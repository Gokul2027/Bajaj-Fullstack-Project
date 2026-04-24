const request = require('supertest');

const app = require('../app');

describe('POST /bfhl', () => {
  test('rejects invalid request bodies', async () => {
    const response = await request(app).post('/bfhl').send({ wrong: [] });

    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      error: 'Request body must include a data array.'
    });
  });

  test('returns no hierarchies for all-invalid input', async () => {
    const response = await request(app)
      .post('/bfhl')
      .send({ data: ['hello', '1->2', 'AB->C'] });

    expect(response.status).toBe(200);
    expect(response.body.hierarchies).toEqual([]);
    expect(response.body.invalid_entries).toEqual(['hello', '1->2', 'AB->C']);
    expect(response.body.summary).toEqual({
      total_trees: 0,
      total_cycles: 0,
      largest_tree_root: ''
    });
  });

  test('marks pure cycles with an empty tree and lexicographic root', async () => {
    const response = await request(app)
      .post('/bfhl')
      .send({ data: ['A->B', 'B->C', 'C->A'] });

    expect(response.status).toBe(200);
    expect(response.body.hierarchies).toEqual([
      {
        root: 'A',
        tree: {},
        has_cycle: true
      }
    ]);
    expect(response.body.summary).toEqual({
      total_trees: 0,
      total_cycles: 1,
      largest_tree_root: ''
    });
  });

  test('keeps the first parent in a diamond case and drops later parents silently', async () => {
    const response = await request(app)
      .post('/bfhl')
      .send({ data: ['A->D', 'B->D', 'C->D'] });

    expect(response.status).toBe(200);
    expect(response.body.hierarchies).toEqual([
      {
        root: 'A',
        tree: {
          A: {
            D: {}
          }
        },
        depth: 2
      }
    ]);
    expect(response.body.invalid_entries).toEqual([]);
    expect(response.body.duplicate_edges).toEqual([]);
  });

  test('returns separate hierarchies for multiple independent trees', async () => {
    const response = await request(app)
      .post('/bfhl')
      .send({ data: ['A->B', 'X->Y'] });

    expect(response.status).toBe(200);
    expect(response.body.hierarchies).toEqual([
      {
        root: 'A',
        tree: {
          A: {
            B: {}
          }
        },
        depth: 2
      },
      {
        root: 'X',
        tree: {
          X: {
            Y: {}
          }
        },
        depth: 2
      }
    ]);
  });

  test('reports duplicate edges only once', async () => {
    const response = await request(app)
      .post('/bfhl')
      .send({ data: ['A->B', 'A->B', 'A->B'] });

    expect(response.status).toBe(200);
    expect(response.body.duplicate_edges).toEqual(['A->B']);
    expect(response.body.hierarchies).toEqual([
      {
        root: 'A',
        tree: {
          A: {
            B: {}
          }
        },
        depth: 2
      }
    ]);
  });

  test('treats trimmed edges as valid', async () => {
    const response = await request(app)
      .post('/bfhl')
      .send({ data: [' A->B '] });

    expect(response.status).toBe(200);
    expect(response.body.invalid_entries).toEqual([]);
    expect(response.body.hierarchies).toEqual([
      {
        root: 'A',
        tree: {
          A: {
            B: {}
          }
        },
        depth: 2
      }
    ]);
  });

  test('rejects self-loops as invalid entries', async () => {
    const response = await request(app)
      .post('/bfhl')
      .send({ data: ['A->A'] });

    expect(response.status).toBe(200);
    expect(response.body.hierarchies).toEqual([]);
    expect(response.body.invalid_entries).toEqual(['A->A']);
  });

  test('uses lexicographic order to break depth ties in the summary', async () => {
    const response = await request(app)
      .post('/bfhl')
      .send({ data: ['B->C', 'A->D'] });

    expect(response.status).toBe(200);
    expect(response.body.summary).toEqual({
      total_trees: 2,
      total_cycles: 0,
      largest_tree_root: 'A'
    });
  });

  test('matches the worked example from the guide', async () => {
    const response = await request(app).post('/bfhl').send({
      data: [
        'A->B',
        'A->C',
        'B->D',
        'C->E',
        'E->F',
        'X->Y',
        'Y->Z',
        'Z->X',
        'P->Q',
        'Q->R',
        'G->H',
        'G->H',
        'G->I',
        'hello',
        '1->2',
        'A->'
      ]
    });

    expect(response.status).toBe(200);
    expect(response.body.invalid_entries).toEqual(['hello', '1->2', 'A->']);
    expect(response.body.duplicate_edges).toEqual(['G->H']);
    expect(response.body.summary).toEqual({
      total_trees: 3,
      total_cycles: 1,
      largest_tree_root: 'A'
    });
    expect(response.body.hierarchies).toEqual([
      {
        root: 'A',
        tree: {
          A: {
            B: {
              D: {}
            },
            C: {
              E: {
                F: {}
              }
            }
          }
        },
        depth: 4
      },
      {
        root: 'X',
        tree: {},
        has_cycle: true
      },
      {
        root: 'P',
        tree: {
          P: {
            Q: {
              R: {}
            }
          }
        },
        depth: 3
      },
      {
        root: 'G',
        tree: {
          G: {
            H: {},
            I: {}
          }
        },
        depth: 2
      }
    ]);
  });
});

