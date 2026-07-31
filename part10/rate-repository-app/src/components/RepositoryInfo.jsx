import { View, ActivityIndicator } from "react-native";
import { useParams } from "react-router-native";

import RepositoryItem from "./RepositoryItem";
import useRepository from "../hooks/useRepository";

const RepositoryInfo = () => {
  const { id } = useParams();

  const { repository, loading } = useRepository(id);

  if (loading) {
    return <ActivityIndicator />;
  }

  return (
    <View>
      <RepositoryItem
        item={repository}
        showGitHubButton={true}
      />
    </View>
  );
};

export default RepositoryInfo;