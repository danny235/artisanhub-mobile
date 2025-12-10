// src/apollo/client.ts
import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";

const client = new ApolloClient({
  link: new HttpLink({uri: "https://artisanhubb-backend.onrender.com/"}), // Replace with your GraphQL server URI
  cache: new InMemoryCache(),
  
});

export default client;
