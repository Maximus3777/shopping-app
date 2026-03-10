import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Modal, Image, ScrollView, Platform } from 'react-native';
import { Camera, X, Image as ImageIcon } from 'lucide-react-native';
import * as ImagePicker from 'expo-image-picker';
import { useStore } from '../store/useStore';

interface AddFormProps {
    visible: boolean;
    onClose: () => void;
}

const PREDEFINED_STORES = ['Ашан', 'Магнит', 'Пятерочка', 'Русский магазин', 'Лента', 'Аптека'];

export const AddForm: React.FC<AddFormProps> = ({ visible, onClose }) => {
    const addItem = useStore(state => state.addItem);
    const [name, setName] = useState('');
    const [selectedStores, setSelectedStores] = useState<string[]>([]);
    const [photoUri, setPhotoUri] = useState<string | null>(null);

    const handlePickImage = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.5,
        });

        if (!result.canceled) {
            setPhotoUri(result.assets[0].uri);
        }
    };

    const handleTakePhoto = async () => {
        const permissionResult = await ImagePicker.requestCameraPermissionsAsync();

        if (permissionResult.granted === false) {
            alert("Необходим доступ к камере для фото товара!");
            return;
        }

        const result = await ImagePicker.launchCameraAsync({
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.5,
        });

        if (!result.canceled) {
            setPhotoUri(result.assets[0].uri);
        }
    };

    const toggleStore = (store: string) => {
        setSelectedStores(prev =>
            prev.includes(store) ? prev.filter(s => s !== store) : [...prev, store]
        );
    };

    const handleSubmit = () => {
        if (!name.trim()) {
            alert('Введите название товара!');
            return;
        }

        addItem({
            listId: 'default',
            name: name.trim(),
            quantity: 1,
            photoUrl: photoUri,
            stores: selectedStores,
            isPurchased: false,
        });

        // Очистка формы
        setName('');
        setSelectedStores([]);
        setPhotoUri(null);
        onClose();
    };

    return (
        <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
            <View style={styles.container}>
                <View style={styles.header}>
                    <Text style={styles.title}>Новый товар</Text>
                    <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
                        <X size={32} color="#000" />
                    </TouchableOpacity>
                </View>

                <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">

                    <View style={styles.photoSection}>
                        {photoUri ? (
                            <View style={styles.photoContainer}>
                                <Image source={{ uri: photoUri }} style={styles.photo} />
                                <TouchableOpacity style={styles.deletePhoto} onPress={() => setPhotoUri(null)}>
                                    <X size={20} color="#fff" />
                                </TouchableOpacity>
                            </View>
                        ) : (
                            <View style={styles.photoButtons}>
                                <TouchableOpacity style={styles.photoBtn} onPress={handleTakePhoto}>
                                    <Camera size={40} color="#007AFF" />
                                    <Text style={styles.photoBtnText}>Сфотографировать</Text>
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.photoBtn} onPress={handlePickImage}>
                                    <ImageIcon size={40} color="#007AFF" />
                                    <Text style={styles.photoBtnText}>Лежит в телефоне</Text>
                                </TouchableOpacity>
                            </View>
                        )}
                    </View>

                    <Text style={styles.label}>Что купить?</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Например: Молоко, Хлеб..."
                        placeholderTextColor="#999"
                        value={name}
                        onChangeText={setName}
                        autoFocus={true}
                        returnKeyType="done"
                    />

                    <Text style={styles.label}>Где продается?</Text>
                    <View style={styles.storeTags}>
                        {PREDEFINED_STORES.map((store) => {
                            const isActive = selectedStores.includes(store);
                            return (
                                <TouchableOpacity
                                    key={store}
                                    style={[styles.tag, isActive && styles.tagActive]}
                                    onPress={() => toggleStore(store)}
                                >
                                    <Text style={[styles.tagText, isActive && styles.tagTextActive]}>{store}</Text>
                                </TouchableOpacity>
                            );
                        })}
                    </View>

                </ScrollView>

                <View style={styles.footer}>
                    <TouchableOpacity
                        style={[styles.submitBtn, !name.trim() && styles.submitBtnDisabled]}
                        onPress={handleSubmit}
                        disabled={!name.trim()}
                    >
                        <Text style={styles.submitBtnText}>Добавить в список</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        padding: 24,
        ...Platform.select({
            ios: { paddingTop: 60 },
            android: { paddingTop: 24 }
        })
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 32,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
    },
    closeBtn: {
        padding: 8,
    },
    label: {
        fontSize: 22,
        fontWeight: '600',
        marginBottom: 12,
        marginTop: 24,
    },
    input: {
        fontSize: 24,
        backgroundColor: '#f5f5f5',
        padding: 20,
        borderRadius: 16,
        color: '#000',
    },
    photoSection: {
        alignItems: 'center',
        marginBottom: 16,
    },
    photoButtons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        gap: 16,
    },
    photoBtn: {
        flex: 1,
        height: 120,
        backgroundColor: '#f0f8ff',
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#007AFF',
        borderStyle: 'dashed',
    },
    photoBtnText: {
        marginTop: 12,
        fontSize: 16,
        color: '#007AFF',
        fontWeight: '500',
        textAlign: 'center',
    },
    photoContainer: {
        position: 'relative',
        width: 200,
        height: 200,
    },
    photo: {
        width: '100%',
        height: '100%',
        borderRadius: 16,
    },
    deletePhoto: {
        position: 'absolute',
        top: -10,
        right: -10,
        backgroundColor: '#ff3b30',
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    storeTags: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
    },
    tag: {
        backgroundColor: '#f0f0f0',
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 24,
    },
    tagActive: {
        backgroundColor: '#007AFF',
    },
    tagText: {
        fontSize: 18,
        color: '#333',
    },
    tagTextActive: {
        color: '#fff',
        fontWeight: 'bold',
    },
    footer: {
        paddingVertical: 24,
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
    },
    submitBtn: {
        backgroundColor: '#34C759',
        paddingVertical: 20,
        borderRadius: 16,
        alignItems: 'center',
    },
    submitBtnDisabled: {
        backgroundColor: '#ccc',
    },
    submitBtnText: {
        color: '#fff',
        fontSize: 24,
        fontWeight: 'bold',
    },
});
