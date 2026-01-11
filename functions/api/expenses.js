// Cloudflare Pages Function - Expense API
// Handles CRUD operations for expenses in D1 database

export async function onRequest(context) {
    const { request, env } = context;
    const { pathname } = new URL(request.url);

    // CORS headers for all responses
    const corsHeaders = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
    };

    // Handle preflight requests
    if (request.method === 'OPTIONS') {
        return new Response(null, {
            headers: corsHeaders
        });
    }

    try {
        // GET /api/expenses - Get all expenses
        if (request.method === 'GET') {
            const { results } = await env.DB.prepare(
                'SELECT * FROM expenses ORDER BY category, name'
            ).all();

            // Group expenses by category
            const expenses = {
                monthlyRequired: [],
                monthlyElective: [],
                annual: [],
                quarterly: [],
                semiannual: []
            };

            results.forEach(row => {
                const expense = {
                    id: row.id,
                    name: row.name,
                    amount: row.amount,
                    ...(row.day && { day: row.day }),
                    ...(row.next_payment && { nextPayment: row.next_payment })
                };
                expenses[row.category].push(expense);
            });

            return new Response(JSON.stringify(expenses), {
                headers: {
                    'Content-Type': 'application/json',
                    ...corsHeaders
                }
            });
        }

        // POST /api/expenses - Create new expense
        if (request.method === 'POST') {
            const body = await request.json();
            const { id, name, amount, category, day, nextPayment } = body;

            if (!id || !name || !amount || !category) {
                return new Response(JSON.stringify({ error: 'Missing required fields' }), {
                    status: 400,
                    headers: {
                        'Content-Type': 'application/json',
                        ...corsHeaders
                    }
                });
            }

            await env.DB.prepare(
                'INSERT INTO expenses (id, name, amount, category, day, next_payment) VALUES (?, ?, ?, ?, ?, ?)'
            ).bind(id, name, amount, category, day || null, nextPayment || null).run();

            return new Response(JSON.stringify({ success: true, id }), {
                status: 201,
                headers: {
                    'Content-Type': 'application/json',
                    ...corsHeaders
                }
            });
        }

        // PUT /api/expenses - Update expense
        if (request.method === 'PUT') {
            const body = await request.json();
            const { id, name, amount, category, day, nextPayment } = body;

            if (!id) {
                return new Response(JSON.stringify({ error: 'Missing expense ID' }), {
                    status: 400,
                    headers: {
                        'Content-Type': 'application/json',
                        ...corsHeaders
                    }
                });
            }

            await env.DB.prepare(
                'UPDATE expenses SET name = ?, amount = ?, category = ?, day = ?, next_payment = ? WHERE id = ?'
            ).bind(name, amount, category, day || null, nextPayment || null, id).run();

            return new Response(JSON.stringify({ success: true, id }), {
                headers: {
                    'Content-Type': 'application/json',
                    ...corsHeaders
                }
            });
        }

        // DELETE /api/expenses?id=xxx - Delete expense
        if (request.method === 'DELETE') {
            const url = new URL(request.url);
            const id = url.searchParams.get('id');

            if (!id) {
                return new Response(JSON.stringify({ error: 'Missing expense ID' }), {
                    status: 400,
                    headers: {
                        'Content-Type': 'application/json',
                        ...corsHeaders
                    }
                });
            }

            await env.DB.prepare('DELETE FROM expenses WHERE id = ?').bind(id).run();

            return new Response(JSON.stringify({ success: true, id }), {
                headers: {
                    'Content-Type': 'application/json',
                    ...corsHeaders
                }
            });
        }

        return new Response(JSON.stringify({ error: 'Method not allowed' }), {
            status: 405,
            headers: {
                'Content-Type': 'application/json',
                ...corsHeaders
            }
        });

    } catch (error) {
        console.error('API Error:', error);
        return new Response(JSON.stringify({ error: error.message }), {
            status: 500,
            headers: {
                'Content-Type': 'application/json',
                ...corsHeaders
            }
        });
    }
}
