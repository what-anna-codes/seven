import { ApolloClient, InMemoryCache, HttpLink } from '@apollo/client';

export const client = new ApolloClient({
    link: new HttpLink({
        uri: process.env.NEXT_PUBLIC_API || "",
    }),
    cache: new InMemoryCache({
        typePolicies: {
            Query: {
                fields: {
                    tasks: {
          // Non-normalized Author object within Book
             merge(existing, incoming, { mergeObjects }) {
                  console.log('existing', existing, 'incoming', incoming);

                    return incoming;
               


          },
        },
      },
    }}
    }),
});