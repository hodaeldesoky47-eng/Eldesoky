import { buildSchema } from 'graphql';
import { graphqlHTTP } from 'express-graphql';

const schema = buildSchema(`
  type User { id: ID!, email: String!, name: String!, points: Int! }
  type Publication { id: ID!, title: String!, abstract: String!, content: String! }
  type Experiment { id: ID!, name: String!, parameters: String!, result: String }
  type Query {
    publications: [Publication!]!
    experiments: [Experiment!]!
    me: User
  }
`);

export function graphQLMiddleware({ repo, jwtSecret }: any){
  const root = {
    publications: async () => repo.listPublications(),
    experiments: async () => repo.listExperiments(),
    me: async (_: any, ctx: any) => ctx.user || null
  };
  return graphqlHTTP((req) => {
    // simplistic auth parse
    const auth = req.headers.authorization || '';
    let user = null;
    if (auth.startsWith('Bearer ')) {
      const token = auth.slice(7);
      try { user = (JSON.parse(Buffer.from(token.split('.')[1], 'base64').toString()) as any); } catch {}
    }
    return { schema, rootValue: root, graphiql: true, context: { user } };
  });
}



