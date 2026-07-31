import { useQuery } from '@apollo/client/react';import { GET_REPOSITORIES } from '../graphql/queries';
const useRepositories = (variables) => {
  const { data, loading, error } = useQuery(GET_REPOSITORIES, {
    variables,
    fetchPolicy: "cache-and-network",
  });

  return {
    repositories: data ? data.repositories : undefined,
    loading,
    error,
  };
};

export default useRepositories;