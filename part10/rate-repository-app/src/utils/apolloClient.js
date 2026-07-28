import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client';
console.log(process.env.EXPO_PUBLIC_APOLLO_URI);
const httpLink = new HttpLink({
  uri: process.env.EXPO_PUBLIC_APOLLO_URI,
});

const createApolloClient = () =>
  new ApolloClient({
    link: httpLink,
    cache: new InMemoryCache(),
  });
export default createApolloClient;