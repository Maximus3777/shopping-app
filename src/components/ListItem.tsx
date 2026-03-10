import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { Plus, Minus, Check, Store } from 'lucide-react-native';
import { Item } from '../types';
import { useStore } from '../store/useStore';

interface ListItemProps {
    item: Item;
}

export const ListItem: React.FC<ListItemProps> = ({ item }) => {
    const togglePurchased = useStore(state => state.togglePurchased);
    const updateQuantity = useStore(state => state.updateQuantity);
    const uiMode = useStore(state => state.uiMode);

    return (
        <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => togglePurchased(item.id)}
            style={[
                styles.container,
                uiMode === 'child' && styles.containerChild,
                uiMode === 'grandpa' && styles.containerGrandpa,
                item.isPurchased && styles.purchasedContainer
            ]}
        >
            <View style={[styles.imageContainer, uiMode === 'grandpa' && styles.imageContainerGrandpa, uiMode === 'child' && styles.imageContainerChild]}>
                {item.photoUrl ? (
                    <Image source={{ uri: item.photoUrl }} style={styles.image} />
                ) : (
                    <View style={styles.placeholderImage}>
                        <Text style={[styles.placeholderEmoji, uiMode === 'grandpa' && styles.placeholderEmojiGrandpa]}>📦</Text>
                    </View>
                )}
                {item.isPurchased && (
                    <View style={styles.purchasedOverlay}>
                        <Check color="#fff" size={40} strokeWidth={3} />
                    </View>
                )}
            </View>

            <View style={styles.content}>
                <Text style={[
                    styles.name,
                    uiMode === 'grandpa' && styles.nameGrandpa,
                    uiMode === 'child' && styles.nameChild,
                    item.isPurchased && styles.purchasedText
                ]} numberOfLines={2}>
                    {item.name} {uiMode === 'child' && !item.isPurchased && '✨'}
                </Text>

                {item.stores.length > 0 && (
                    <View style={styles.storesContainer}>
                        <Store size={14} color="#666" />
                        <Text style={styles.storeText}>{item.stores.join(', ')}</Text>
                    </View>
                )}

                <View style={styles.controls}>
                    <TouchableOpacity
                        style={[styles.button, uiMode === 'grandpa' && styles.buttonGrandpa, uiMode === 'child' && styles.buttonChild]}
                        onPress={(e) => { e.stopPropagation(); updateQuantity(item.id, -1); }}
                        disabled={item.isPurchased}
                    >
                        <Minus size={24} color={item.isPurchased ? '#ccc' : '#000'} />
                    </TouchableOpacity>
                    <Text style={[styles.quantity, uiMode === 'grandpa' && styles.quantityGrandpa, item.isPurchased && styles.purchasedText]}>
                        {item.quantity} шт
                    </Text>
                    <TouchableOpacity
                        style={[styles.button, uiMode === 'grandpa' && styles.buttonGrandpa, uiMode === 'child' && styles.buttonChildAlt]}
                        onPress={(e) => { e.stopPropagation(); updateQuantity(item.id, 1); }}
                        disabled={item.isPurchased}
                    >
                        <Plus size={24} color={item.isPurchased ? '#ccc' : '#000'} />
                    </TouchableOpacity>
                </View>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 12,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
    },
    containerGrandpa: {
        padding: 16,
        marginBottom: 16,
        borderWidth: 2,
        borderColor: '#000',
    },
    containerChild: {
        backgroundColor: '#FFE5B4',
        borderRadius: 24,
        borderWidth: 4,
        borderColor: '#FFB6C1',
    },
    purchasedContainer: {
        opacity: 0.6,
        backgroundColor: '#f5f5f5',
    },
    imageContainer: {
        width: 80,
        height: 80,
        borderRadius: 12,
        overflow: 'hidden',
        marginRight: 16,
        backgroundColor: '#f0f0f0',
    },
    imageContainerGrandpa: {
        width: 100,
        height: 100,
    },
    imageContainerChild: {
        borderRadius: 40,
        borderWidth: 2,
        borderColor: '#FFF',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    placeholderImage: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    placeholderEmoji: {
        fontSize: 40,
    },
    placeholderEmojiGrandpa: {
        fontSize: 50,
    },
    purchasedOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(76, 175, 80, 0.7)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        flex: 1,
        justifyContent: 'space-between',
    },
    name: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 4,
    },
    nameGrandpa: {
        fontSize: 28,
        fontWeight: '900',
    },
    nameChild: {
        color: '#FF1493',
    },
    purchasedText: {
        textDecorationLine: 'line-through',
        color: '#888',
    },
    storesContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    storeText: {
        fontSize: 14,
        color: '#666',
        marginLeft: 4,
    },
    controls: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    button: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#f0f0f0',
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonGrandpa: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#e0e0e0',
    },
    buttonChild: {
        backgroundColor: '#FFB6C1',
    },
    buttonChildAlt: {
        backgroundColor: '#98FB98',
    },
    quantity: {
        fontSize: 18,
        fontWeight: '600',
        marginHorizontal: 16,
        minWidth: 40,
        textAlign: 'center',
    },
    quantityGrandpa: {
        fontSize: 24,
        fontWeight: '900',
        minWidth: 50,
    },
});
