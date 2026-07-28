import { FlatList, View, StyleSheet } from "react-native";
import RepositoryItem from "./RepositoryItem";
import { useState, useEffect } from 'react';
import useRepositories from '../hooks/useRepositories';
const styles = StyleSheet.create({
  separator: {
    height: 10,
  },
});



const ItemSeparator = () => <View style={styles.separator} />;

const RepositoryList = () => {
const { repositories } = useRepositories();
 console.log(JSON.stringify(repositories, null, 2));
  // Get the nodes from the edges array
  const repositoryNodes = repositories;
  return (
    <FlatList

      data={repositoryNodes}      
      ItemSeparatorComponent={ItemSeparator}
      renderItem={({ item }) => <RepositoryItem item={item} />}
      keyExtractor={(item) => item.id}
    />
  );
};

export default RepositoryList;
