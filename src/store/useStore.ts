import { create } from 'zustand';
import { Item } from '../types';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { persist, createJSONStorage } from 'zustand/middleware';

export type UiMode = 'normal' | 'grandpa' | 'child';

interface ShoppingStore {
    items: Item[];
    uiMode: UiMode;
    setUiMode: (mode: UiMode) => void;
    addItem: (item: Omit<Item, 'id' | 'createdAt'>) => void;
    togglePurchased: (id: string) => void;
    updateQuantity: (id: string, delta: number) => void;
    removeItem: (id: string) => void;
}

export const useStore = create<ShoppingStore>()(
    persist(
        (set) => ({
            items: [
                {
                    id: '1',
                    listId: 'default',
                    name: 'Молоко',
                    photoUrl: null,
                    quantity: 1,
                    stores: ['Ашан'],
                    isPurchased: false,
                    createdAt: Date.now(),
                },
                {
                    id: '2',
                    listId: 'default',
                    name: 'Хлеб',
                    photoUrl: null,
                    quantity: 2,
                    stores: ['Пятерочка', 'Пекарня'],
                    isPurchased: false,
                    createdAt: Date.now() - 1000,
                }
            ],
            uiMode: 'normal',
            setUiMode: (mode) => set({ uiMode: mode }),
            addItem: (newItem) => set((state) => ({
                items: [
                    {
                        ...newItem,
                        id: Math.random().toString(36).substr(2, 9),
                        createdAt: Date.now(),
                    },
                    ...state.items,
                ],
            })),
            togglePurchased: (id) => set((state) => ({
                items: state.items.map(item =>
                    item.id === id ? { ...item, isPurchased: !item.isPurchased } : item
                ).sort((a, b) => {
                    // Купленные в конце списка
                    if (a.id === id) return !a.isPurchased ? 1 : -1;
                    if (b.id === id) return !b.isPurchased ? -1 : 1;
                    if (a.isPurchased === b.isPurchased) return b.createdAt - a.createdAt;
                    return a.isPurchased ? 1 : -1;
                })
            })),
            updateQuantity: (id, delta) => set((state) => ({
                items: state.items.map(item =>
                    item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
                )
            })),
            removeItem: (id) => set((state) => ({
                items: state.items.filter(item => item.id !== id)
            })),
        }),
        {
            name: 'shopping-storage',
            storage: createJSONStorage(() => AsyncStorage),
        }
    )
);
