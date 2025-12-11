import {  gql } from "@apollo/client";


export const USER_PROFILE_QUERY = gql`
  query Me {
    me {
      avatarUrl
      createdAt
      email
      id
      metadata
      name
      phone
      role
    }
  }
`;