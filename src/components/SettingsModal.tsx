import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, SafeAreaView } from 'react-native';
import { X, User, Baby, Activity } from 'lucide-react-native';
import { useStore, UiMode } from '../store/useStore';

interface SettingsModalProps {
    visible: boolean;
    onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ visible, onClose }) => {
    const uiMode = useStore(state => state.uiMode);
    const setUiMode = useStore(state => state.setUiMode);

    const ModeOption = ({ mode, title, description, icon: Icon }: { mode: UiMode, title: string, description: string, icon: any }) => {
        const isActive = uiMode === mode;
        return (
            <TouchableOpacity
                style={[styles.optionCard, isActive && styles.optionCardActive]}
                onPress={() => setUiMode(mode)}
                activeOpacity={0.8}
            >
                <View style={[styles.iconContainer, isActive && styles.iconContainerActive]}>
                    <Icon size={32} color={isActive ? '#007AFF' : '#666'} />
                </View>
                <View style={styles.optionText}>
                    <Text style={[styles.optionTitle, isActive && styles.optionTitleActive]}>{title}</Text>
                    <Text style={styles.optionDesc} numberOfLines={2}>{description}</Text>
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <Modal visible={visible} animationType="fade" transparent={true}>
            <SafeAreaView style={styles.overlay}>
                <View style={styles.container}>
                    <View style={styles.header}>
                        <Text style={styles.title}>Внешний вид</Text>
                        <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
                            <X size={28} color="#000" />
                        </TouchableOpacity>
                    </View>

                    <View style={styles.optionsList}>
                        <ModeOption
                            mode="normal"
                            title="Обычный вид"
                            description="Стандартный и чистый интерфейс для большинства ситуаций."
                            icon={Activity}
                        />
                        <ModeOption
                            mode="grandpa"
                            title="Для бабушек и дедушек"
                            description="Огромный шрифт, высокая контрастность, минимум элементов."
                            icon={User}
                        />
                        <ModeOption
                            mode="child"
                            title="Детский режим"
                            description="Яркие карточки, весёлые цвета для мотивации."
                            icon={Baby}
                        />
                    </View>
                </View>
            </SafeAreaView>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    container: {
        backgroundColor: '#f8f9fc',
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
        padding: 24,
        paddingBottom: 48,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.1,
        shadowRadius: 16,
        elevation: 20,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
    },
    closeBtn: {
        backgroundColor: '#eaeceF',
        padding: 8,
        borderRadius: 20,
    },
    optionsList: {
        gap: 16,
    },
    optionCard: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 20,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: 'transparent',
    },
    optionCardActive: {
        borderColor: '#007AFF',
        backgroundColor: '#F0F8FF',
    },
    iconContainer: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#f5f5f5',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    iconContainerActive: {
        backgroundColor: '#fff',
    },
    optionText: {
        flex: 1,
    },
    optionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 4,
    },
    optionTitleActive: {
        color: '#007AFF',
    },
    optionDesc: {
        fontSize: 14,
        color: '#666',
        lineHeight: 20,
    },
});
