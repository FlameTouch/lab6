import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { AppProvider } from './contexts/AppContext';
import WelcomeScreen from './screens/WelcomeScreen';
import GameScreen from './screens/GameScreen';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { useApp } from './contexts/AppContext';

const AppContent: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<'welcome' | 'game'>('welcome');
  const { t, colors } = useApp();

  const handleStartGame = () => {
    setCurrentScreen('game');
  };

  const handleBackToWelcome = () => {
    setCurrentScreen('welcome');
  };

  if (currentScreen === 'welcome') {
    return (
      <View style={styles.container}>
        <WelcomeScreen />
        <View style={[styles.startButtonContainer, { backgroundColor: colors.background, borderTopWidth: 1, borderTopColor: colors.border }]}>
          <TouchableOpacity
            style={[styles.startButton, { backgroundColor: colors.primary }]}
            onPress={handleStartGame}
          >
            <Text style={styles.startButtonText}>{t('welcome.startGame')}</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return <GameScreen onBack={handleBackToWelcome} />;
};

export default function App() {
  return (
    <AppProvider>
      <StatusBar style="auto" />
      <AppContent />
    </AppProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  startButtonContainer: {
    padding: 20,
    paddingBottom: 32,
  },
  startButton: {
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  startButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
});

