import { useQuery } from "@tanstack/react-query";
import { ScrollView, View } from "react-native";

import { Text } from "@/components/nativewindui/Text";
import { getStores } from "@/data/stores";

export default function StoresScreen() {
  const {
    data: stores,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["stores"],
    queryFn: getStores,
  });

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-background p-6">
        <Text className="text-muted-foreground">Loading stores…</Text>
      </View>
    );
  }

  if (isError) {
    return (
      <View className="flex-1 items-center justify-center bg-background p-6">
        <Text className="text-destructive">
          Error:{" "}
          {error instanceof Error ? error.message : "Failed to load stores"}
        </Text>
      </View>
    );
  }

  if (!stores?.length) {
    return (
      <View className="flex-1 items-center justify-center bg-background p-6">
        <Text className="text-muted-foreground">No stores found.</Text>
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-background">
      <View className="p-4">
        <Text variant="title2" className="mb-4 text-foreground">
          Stores
        </Text>
        <View className="overflow-hidden rounded-lg border border-border">
          {/* Table header */}
          <View className="flex-row border-b border-border bg-muted/50">
            <View className="flex-1 border-r border-border p-3">
              <Text variant="subhead" className="font-semibold text-foreground">
                ID
              </Text>
            </View>
            <View className="flex-1 border-r border-border p-3">
              <Text variant="subhead" className="font-semibold text-foreground">
                Name
              </Text>
            </View>
            <View className="flex-[2] p-3">
              <Text variant="subhead" className="font-semibold text-foreground">
                Address
              </Text>
            </View>
          </View>
          {/* Table body */}
          {stores.map((store, index) => (
            <View
              key={store.id}
              className={`flex-row ${index % 2 === 1 ? "bg-muted/20" : "bg-card"}`}
            >
              <View className="flex-1 border-r border-border p-3">
                <Text variant="body" className="text-foreground">
                  {store.id}
                </Text>
              </View>
              <View className="flex-1 border-r border-border p-3">
                <Text variant="body" className="text-foreground">
                  {store.name}
                </Text>
              </View>
              <View className="flex-[2] p-3">
                <Text variant="body" className="text-muted-foreground">
                  {store.address}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}
