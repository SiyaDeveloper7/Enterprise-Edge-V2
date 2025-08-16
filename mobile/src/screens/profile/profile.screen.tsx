import React, { useState, useCallback } from "react";
import {
  View,
  StyleSheet,
  FlatList,
  Text,
  RefreshControl,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useSelector } from "react-redux";
import { RootState, useAppDispatch } from "../../redux/store";
import { useGetEServicesByUserQuery } from "../../api/e-service-api";
import { ActivityIndicator, Button, Divider, List } from "react-native-paper";
import { EServicesCard } from "../e-services/components/e-services-card";
import { signOut } from "../../redux/features/auth.slice";
import { profileStyles } from "./style";
import ConfirmationSignOut from "./components/confirm-sign-out";
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { theme } from "../../configs/theme";

export const ProfileScreen = (): React.JSX.Element => {
  const navigation = useNavigation();
  const dispatch = useAppDispatch();
  const user = useSelector((state: RootState) => state.authReducer.user);
  const [dialogVisible, setDialogVisible] = React.useState<boolean>(false);
  const {
    data: purchasedServices = [],
    isLoading,
    error,
    refetch,
  } = useGetEServicesByUserQuery({ userId: user?.id || "" });
  const handleSignOut = () => dispatch(signOut());
  const [refreshing, setRefreshing] = useState(false);
  const showDialog = (): void => setDialogVisible(true);
  const hideDialog = (): void => setDialogVisible(false);
  const confirmSignOut = (): void => {
    hideDialog();
    handleSignOut();
  };
  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await refetch().unwrap();
    } catch (err) {
      console.error("Error refreshing services:", err);
    } finally {
      setRefreshing(false);
    }
  }, [refetch]);

  return (
    <SafeAreaView style={styles.mainContainer}>
      <View style={styles.mainContainer}>
        {/* Fixed Header Section */}
        <View style={styles.fixedHeader}>
          <View style={styles.header}>
            <TouchableOpacity 
              style={styles.backButton}
              onPress={() => navigation.goBack()}
            >
              <MaterialCommunityIcons
                name="chevron-left"
                size={35}
                color={theme.colors.primary}
              />
            </TouchableOpacity>
          </View>

          {/* Profile Header */}
          <View style={styles.profileHeader}>
            <View style={styles.avatarContainer}>
              <MaterialCommunityIcons
                name="account-circle"
                size={80}
                color={theme.colors.primary}
              />
            </View>
            <Text style={styles.userName}>{user?.firstName + ' ' + user?.lastName}</Text>
            <Text style={styles.userEmail}>{user?.emailAddress}</Text>
          </View>
        </View>

        {/* Scrollable Content */}
        <ScrollView 
          style={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={[theme.colors.primary]}
              tintColor={theme.colors.primary}
            />
          }
        >
          {/* Profile Menu Items */}
          <View style={styles.menuSection}>
            <List.Section>
              <List.Item
                title="Personal Information"
                left={props => <List.Icon {...props} icon="account" />}
                right={props => <List.Icon {...props} icon="chevron-right" />}
                onPress={() => {}}
              />
              <Divider />
              <List.Item
                title="Payment Methods"
                left={props => <List.Icon {...props} icon="credit-card" />}
                right={props => <List.Icon {...props} icon="chevron-right" />}
                onPress={() => {}}
              />
              <Divider />
              <List.Item
                title="Notifications"
                left={props => <List.Icon {...props} icon="bell" />}
                right={props => <List.Icon {...props} icon="chevron-right" />}
                onPress={() => {}}
              />
              <Divider />
              <List.Item
                title="Security"
                left={props => <List.Icon {...props} icon="shield" />}
                right={props => <List.Icon {...props} icon="chevron-right" />}
                onPress={() => {}}
              />
            </List.Section>
          </View>

          {/* E-Services Section */}
          <View style={styles.servicesSection}>
            <Text style={styles.sectionTitle}>My E-Services</Text>

            {isLoading && <ActivityIndicator animating style={styles.loader} />}

            {error && <Text style={styles.errorText}>Failed to load services.</Text>}

            {!isLoading && !error && (
              <View style={styles.servicesList}>
                {purchasedServices.length === 0 ? (
                  <Text style={styles.emptyText}>
                    You do not have any e-services yet.
                  </Text>
                ) : (
                  purchasedServices.map((item, index) => (
                    <View key={item.id} style={styles.serviceItem}>
                      <View style={styles.serviceIconContainer}>
                        <MaterialCommunityIcons
                          name="file-document"
                          size={24}
                          color={theme.colors.primary}
                        />
                      </View>
                      <View style={styles.serviceContent}>
                        <Text style={styles.serviceTitle}>{item.name}</Text>
                      </View>
                      <MaterialCommunityIcons
                        name="chevron-right"
                        size={24}
                        color="#B0B0B0"
                      />
                    </View>
                  ))
                )}
              </View>
            )}
          </View>

          <Button
            mode="contained"
            onPress={showDialog}
            style={styles.signOutButton}
            labelStyle={styles.signOutButtonText}
          >
            Sign Out
          </Button>
        </ScrollView>
      </View>

      <ConfirmationSignOut
        visible={dialogVisible}
        onConfirm={confirmSignOut}
        onCancel={hideDialog}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  fixedHeader: {
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  backButton: {
    padding: 8,
    paddingTop: 25,
    marginRight: 28,
  },
  profileHeader: {
    padding: 5,
    alignItems: 'center',
  },
  scrollContainer: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 24,
  },
  avatarContainer: {
    marginBottom: 0,
  },
  userName: {
    fontSize: 24,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 16,
    color: '#7F8C8D',
  },
  menuSection: {
    backgroundColor: '#FFFFFF',
    marginTop: 16,
    borderRadius: 12,
    marginHorizontal: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  servicesSection: {
    marginTop: 16,
    marginHorizontal: 16,
    marginBottom: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 16,
  },
  loader: {
    marginVertical: 20,
  },
  emptyText: {
    textAlign: 'center',
    color: '#7F8C8D',
    marginTop: 20,
    fontSize: 16,
    width: '100%',
  },
  errorText: {
    color: '#E74C3C',
    textAlign: 'center',
    marginVertical: 10,
    fontSize: 16,
  },
  signOutButton: {
    marginHorizontal: 16,
    marginBottom: 24,
    borderRadius: 8,
    backgroundColor: theme.colors.primary,
  },
  signOutButtonText: {
    fontSize: 16,
    fontWeight: '600',
    paddingVertical: 4,
  },
  servicesList: {
    marginTop: 8,
  },
  serviceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  serviceIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(33, 150, 243, 0.08)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  serviceContent: {
    flex: 1,
  },
  serviceTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#2C3E50',
    marginBottom: 2,
  },
}); 