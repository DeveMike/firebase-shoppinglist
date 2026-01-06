import React, { useEffect, useState } from "react";
import { Alert, FlatList, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { db } from "../../firebase/config";
import { addDoc, collection, deleteDoc, doc, onSnapshot, orderBy, query, serverTimestamp } from "firebase/firestore";

type Item = {
  id: string;
  text: string;
};

export default function HomeScreen() {
  const [items, setItems] = useState<Item[]>([]);
  const [text, setText] = useState("");

  //READ
  useEffect(() => {
    const itemsRef = collection(db, "items");
    const q = query(itemsRef, orderBy("createdAt", "desc"));

    const unsub = onSnapshot(
      q,
      (snapshot) => {
        const list: Item[] = snapshot.docs.map((d) => ({
          id: d.id,
          text: (d.data()?.text ?? "") as string,
        }));
        setItems(list);
      },
      (err) => Alert.alert("Firestore error", err.message)
    );

    return () => unsub();
  }, []);

  //CREATE
  const addItem = async () => {
    const value = text.trim();
    if (!value) return;

    try {
      await addDoc(collection(db, "items"), {
        text: value,
        createdAt: serverTimestamp(),
      });
      setText("");
    } catch (err: any) {
      Alert.alert("Add failed", err.message);
    }
  };

  //DELETE
  const removeItem = async (id: string) => {
    try {
      await deleteDoc(doc(db, "items", id));
    } catch (err: any) {
      Alert.alert("Delete failed", err.message);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0b0b0f" />
      <Text style={styles.title}>Shopping List (Firestore)</Text>

      <View style={styles.inputRow}>
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="Add item..."
          placeholderTextColor="#9aa0a6"
          style={styles.input}
          onSubmitEditing={addItem}
          returnKeyType="done"
        />
        <TouchableOpacity style={styles.addBtn} onPress={addItem}>
          <Text style={styles.addBtnText}>Add</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={items}
        keyExtractor={(i) => i.id}
        contentContainerStyle={{ gap: 10, paddingTop: 10 }}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.rowText}>{item.text}</Text>
            <TouchableOpacity
              style={styles.deleteBtn}
              onPress={() => removeItem(item.id)}
            >
              <Text style={styles.deleteText}>Delete</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>No items yet. Add your first one.</Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#0b0b0f",
  },

  title: {
    color: "white",
    fontSize: 22,
    fontWeight: "700",
  },

  inputRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 14,
  },

  input: {
    flex: 1,
    backgroundColor: "#151520",
    borderColor: "#242436",
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
    color: "white",
  },

  addBtn: {
    backgroundColor: "#2b6cff",
    borderRadius: 12,
    paddingHorizontal: 16,
    justifyContent: "center",
  },

  addBtnText: {
    color: "white",
    fontWeight: "700",
  },

  row: {
    backgroundColor: "#151520",
    borderColor: "#242436",
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  rowText: {
    color: "white",
    fontSize: 16,
    flex: 1,
    marginRight: 10,
  },

  deleteBtn: {
    backgroundColor: "#ff3b30",
    padding: 10,
    borderRadius: 10,
  },

  deleteText: {
    color: "white",
    fontWeight: "700",
  },

  empty: {
    color: "#9aa0a6",
    marginTop: 16,
  },
});