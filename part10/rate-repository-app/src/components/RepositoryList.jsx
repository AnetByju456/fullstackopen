import {
  FlatList,
  View,
  StyleSheet,
  Pressable,
  TextInput,
  TouchableOpacity,
  Text,
} from "react-native";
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

  searchContainer: {
    position: "relative",
    marginHorizontal: 15,
    marginTop: 15,
    marginBottom: 10,
  },

  searchInput: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#d1d5da",
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 16,
    paddingRight: 45,
    fontSize: 16,
  },

  clearButton: {
    position: "absolute",
    right: 15,
    top: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
  },

  clearButtonText: {
    fontSize: 20,
    color: "#666",
    fontWeight: "bold",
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
  onEndReached,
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
          <View style={styles.searchContainer}>
            <TextInput
              style={styles.searchInput}
              placeholder="Search repositories..."
              placeholderTextColor="#888"
              value={searchKeyword}
              onChangeText={setSearchKeyword}
            />

            {searchKeyword.length > 0 && (
              <TouchableOpacity
                style={styles.clearButton}
                onPress={() => setSearchKeyword("")}
              >
                <Text style={styles.clearButtonText}>✕</Text>
              </TouchableOpacity>
            )}
          </View>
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
      onEndReached={onEndReached}
      onEndReachedThreshold={0.5}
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

  const { repositories, fetchMore } = useRepositories({
  first: 5,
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
      onEndReached={fetchMore}
    />
  );
};

export default RepositoryList;
