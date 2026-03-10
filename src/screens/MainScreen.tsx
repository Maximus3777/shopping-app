import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView, TouchableOpacity } from 'react-native';
import { useStore } from '../store/useStore';
import { ListItem } from '../components/ListItem';
import { Plus, Settings } from 'lucide-react-native';
import { AddForm } from '../components/AddForm';
import { SettingsModal } from '../components/SettingsModal';

export const MainScreen = () => {
    const items = useStore(state => state.items);
    const uiMode = useStore(state => state.uiMode);
    const [isAddModalVisible, setAddModalVisible] = useState(false);
    const [isSettingsVisible, setSettingsVisible] = useState(false);

    // Статистика
    const totalItems = items.length;
    const purchasedItems = items.filter(i => i.isPurchased).length;
    const showStats = totalItems > 0;

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <View>
                    <Text style={[styles.headerTitle, uiMode === 'grandpa' && styles.headerTitleGrandpa]}>Надо купить</Text>
                    {showStats && (
                        <Text style={styles.stats}>
                            {purchasedItems} / {totalItems}
                        </Text>
                    )}
                </View>
                <TouchableOpacity style={styles.settingsBtn} onPress={() => setSettingsVisible(true)}>
                    <Settings size={28} color="#000" />
                </TouchableOpacity>
            </View>

            {items.length === 0 ? (
                <View style={styles.emptyState}>
                    <Text style={styles.emptyEmoji}>🛒</Text>
                    <Text style={styles.emptyText}>Список пуст!</Text>
                    <Text style={styles.emptySubText}>Нажмите + чтобы добавить товары</Text>
                </View>
            ) : (
                <FlatList
                    data={items}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => <ListItem item={item} />}
                    contentContainerStyle={styles.listContent}
                    keyboardDismissMode="on-drag"
                />
            )}

            <TouchableOpacity
                style={styles.fab}
                onPress={() => setAddModalVisible(true)}
                activeOpacity={0.8}
            >
                <Plus color="#fff" size={40} />
            </TouchableOpacity>

            <AddForm
                visible={isAddModalVisible}
                onClose={() => setAddModalVisible(false)}
            />

            <SettingsModal
                visible={isSettingsVisible}
                onClose={() => setSettingsVisible(false)}
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fc',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        paddingHorizontal: 24,
        paddingVertical: 16,
    },
    headerTitle: {
        fontSize: 40,
        fontWeight: '900',
        color: '#000',
    },
    headerTitleGrandpa: {
        fontSize: 52,
    },
    stats: {
        fontSize: 20,
        fontWeight: '600',
        color: '#888',
    },
    settingsBtn: {
        padding: 8,
        backgroundColor: '#eaeceF',
        borderRadius: 20,
    },
    listContent: {
        paddingHorizontal: 16,
        paddingTop: 8,
        paddingBottom: 120, // Место для FAB
    },
    emptyState: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyEmoji: {
        fontSize: 80,
        marginBottom: 24,
    },
    emptyText: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 8,
    },
    emptySubText: {
        fontSize: 18,
        color: '#888',
        textAlign: 'center',
    },
    fab: {
        position: 'absolute',
        bottom: 40,
        right: 32,
        backgroundColor: '#007AFF', // Яркий синий как в iOS
        width: 80,
        height: 80,
        borderRadius: 40,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#007AFF',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.4,
        shadowRadius: 12,
        elevation: 8,
    },
});
