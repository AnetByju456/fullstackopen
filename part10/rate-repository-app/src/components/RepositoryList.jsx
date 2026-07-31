import { FlatList, View, StyleSheet, Pressable } from "react-native";
import { useNavigate } from "react-router-native";
import { useState } from "react";
import RepositoryItem from "./RepositoryItem";
import useRepositories from "../hooks/useRepositories";
import { Picker } from "@react-native-picker/picker";
const styles = StyleSheet.create({
  separator: {
    height: 10,
  },

  pickerContainer: {
    backgroundColor: "white",
    marginHorizontal: 10,
    marginTop: 10,
    marginBottom: 10,
    borderRadius: 5,
    borderWidth: .295,
    borderColor: "#e1e4e8",
  },

  picker: {
    height: 60,
    width: "100%",
  },
});

const ItemSeparator = () => <View style={styles.separator} />;

export const RepositoryListContainer = ({
  repositories,
  order,
  setOrder,
  navigate,
}) => {
  const repositoryNodes = repositories
    ? repositories.edges.map((edge) => edge.node)
    : [];

  return (
    <FlatList
      data={repositoryNodes}
      ItemSeparatorComponent={ItemSeparator}
      ListHeaderComponent={
        <View style={styles.pickerContainer}>
          <Picker
            style={styles.picker}
            selectedValue={`${order.orderBy}-${order.orderDirection}`}
            onValueChange={(value) => {
              switch (value) {
                case "CREATED_AT-DESC":
                  setOrder({
                    orderBy: "CREATED_AT",
                    orderDirection: "DESC",
                  });
                  break;

                case "RATING_AVERAGE-DESC":
                  setOrder({
                    orderBy: "RATING_AVERAGE",
                    orderDirection: "DESC",
                  });
                  break;

                case "RATING_AVERAGE-ASC":
                  setOrder({
                    orderBy: "RATING_AVERAGE",
                    orderDirection: "ASC",
                  });
                  break;
              }
            }}
          >
            <Picker.Item label="Latest repositories" value="CREATED_AT-DESC" />

            <Picker.Item
              label="Highest rated repositories"
              value="RATING_AVERAGE-DESC"
            />

            <Picker.Item
              label="Lowest rated repositories"
              value="RATING_AVERAGE-ASC"
            />
          </Picker>
        </View>
      }
      renderItem={({ item }) => (
        <Pressable onPress={() => navigate(`/repository/${item.id}`)}>
          <RepositoryItem item={item} />
        </Pressable>
      )}
      keyExtractor={(item) => item.id}
    />
  );
};

const RepositoryList = () => {
  const [order, setOrder] = useState({
    orderBy: "CREATED_AT",
    orderDirection: "DESC",
  });

  const { repositories } = useRepositories(order);
  const navigate = useNavigate();

  return (
    <RepositoryListContainer
      repositories={repositories}
      order={order}
      setOrder={setOrder}
      navigate={navigate}
    />
  );
};

export default RepositoryList;
