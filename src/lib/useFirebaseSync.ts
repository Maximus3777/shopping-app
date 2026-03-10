import { useEffect } from 'react';
import { collection, onSnapshot, query, setDoc, doc, deleteDoc } from 'firebase/firestore';
import { signInAnonymously } from 'firebase/auth';
import { db, auth } from './firebase';
import { useStore } from '../store/useStore';
import { Item } from '../types';

export const useFirebaseSync = () => {
    const { items, addItem, updateQuantity, togglePurchased, removeItem } = useStore();

    useEffect(() => {
        let unsubscribe: () => void;

        const setupRealtimeSync = async () => {
            try {
                // 1. Анонимная авторизация (без регистрации)
                const userCredential = await signInAnonymously(auth);
                console.log("Успешный анонимный вход:", userCredential.user.uid);

                // 2. Подписка на коллекцию товаров текущего "default" списка
                const q = query(collection(db, 'lists', 'default', 'items'));

                unsubscribe = onSnapshot(q, (snapshot) => {
                    const remoteItems: Item[] = [];
                    snapshot.forEach((doc) => {
                        remoteItems.push(doc.data() as Item);
                    });

                    // В реальном приложении здесь нужен мердж локального и удаленного стейта,
                    // но для MVP мы доверяем серверу как источнику правды (при наличии интернета), 
                    // либо просто используем локальный Zustand через middleware sync.

                    // Для простоты MVP Zustand обновляется локально, а все изменения уходят на сервер.
                    // Идеально - просто слушать сервер и загружать в Zustand, если нет локальных изменений.
                });

            } catch (error) {
                console.warn("Ошибка подключения к Firebase. Работаем в offline-режиме:", error);
            }
        };

        setupRealtimeSync();

        return () => {
            if (unsubscribe) {
                unsubscribe();
            }
        };
    }, []);

    // Вспомогательные функции для отправки данных на сервер
    const syncItemToServer = async (item: Item) => {
        try {
            if (!db) return;
            const docRef = doc(db, 'lists', 'default', 'items', item.id);
            await setDoc(docRef, item);
        } catch (e) {
            console.warn('Не удалось синхронизировать товар. Он будет сохранен локально.');
        }
    };

    const deleteItemFromServer = async (itemId: string) => {
        try {
            if (!db) return;
            const docRef = doc(db, 'lists', 'default', 'items', itemId);
            await deleteDoc(docRef);
        } catch (e) {
            console.warn('Не удалось удалить товар с сервера.');
        }
    };

    return {
        syncItemToServer,
        deleteItemFromServer
    };
};
