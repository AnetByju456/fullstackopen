import { FlatList, View, StyleSheet, Pressable, TextInput } from "react-native";
import { useNavigate } from "react-router-native";
import { useState } from "react";
import RepositoryItem from "./RepositoryItem";
import useRepositories from "../hooks/useRepositories";
import { Picker } from "@react-native-picker/picker";
import { useDebounce } from "use-debounce";

const styles = StyleSheet.create({
  separator: {
    height: 10,
  },

  headerContainer: {
    backgroundColor: "#f3f4f6",
    paddingHorizontal: 15,
    paddingTop: 12,
    paddingBottom: 12,
  },

  searchInput: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#0c192d",
    borderRadius: 10,
    paddingHorizontal: 25,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 12,
  },

  pickerContainer: {
    backgroundColor: "#eae8e8",
    borderWidth: 0,
    borderColor: "#d1d5db",
    borderRadius: 10,
    overflow: "hidden",
    paddingHorizontal: 25,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 12,
  },

  picker: {
    height: 54,
    width: "100%",
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#0c192d",
    borderRadius: 10,
    paddingHorizontal: 25,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 12,
  },
});

const ItemSeparator = () => <View style={styles.separator} />;

export const RepositoryListContainer = ({
  repositories,
  order,
  setOrder,
  searchKeyword,
  setSearchKeyword,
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
          <TextInput
            style={{
              backgroundColor: "white",
              margin: 10,
              padding: 12,
              borderRadius: 5,
              borderWidth: 1,
              borderColor: "#d1d5da",
              fontSize: 16,
            }}
            placeholder="Search repositories"
            value={searchKeyword}
            onChangeText={setSearchKeyword}
          />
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
  const [searchKeyword, setSearchKeyword] = useState("");
  const [debouncedSearchKeyword] = useDebounce(searchKeyword, 500);
  const [order, setOrder] = useState({
    orderBy: "CREATED_AT",
    orderDirection: "DESC",
  });

  const { repositories } = useRepositories({
    ...order,
    searchKeyword: debouncedSearchKeyword,
  });
  const navigate = useNavigate();

  return (
    <RepositoryListContainer
      repositories={repositories}
      order={order}
      setOrder={setOrder}
      searchKeyword={searchKeyword}
      setSearchKeyword={setSearchKeyword}
      navigate={navigate}
    />
  );
};

export default RepositoryList;
