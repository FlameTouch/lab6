import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { useApp } from '../contexts/AppContext';

const GameScreen: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { t, colors } = useApp();
  const [currentParagraph, setCurrentParagraph] = useState(1);

  const paragraphs = [
    t('game.paragraph1'),
    t('game.paragraph2'),
    t('game.paragraph3'),
    t('game.paragraph4'),
    t('game.paragraph5'),
    t('game.paragraph6'),
  ];

  const handleNext = () => {
    if (currentParagraph < paragraphs.length) {
      setCurrentParagraph(currentParagraph + 1);
    }
  };

  const handleRestart = () => {
    setCurrentParagraph(1);
  };

  const isLastParagraph = currentParagraph === paragraphs.length;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>
          {t('game.title')}
        </Text>
        <TouchableOpacity
          style={[styles.backButton, { backgroundColor: colors.secondary }]}
          onPress={onBack}
        >
          <Text style={styles.backButtonText}>{t('game.back')}</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.paragraphNumber, { color: colors.primary }]}>
            {currentParagraph} / {paragraphs.length}
          </Text>
          <Text style={[styles.paragraph, { color: colors.text }]}>
            {paragraphs[currentParagraph - 1]}
          </Text>
        </View>
      </ScrollView>

      <View style={styles.actions}>
        {!isLastParagraph ? (
          <TouchableOpacity
            style={[styles.button, { backgroundColor: colors.primary }]}
            onPress={handleNext}
          >
            <Text style={styles.buttonText}>{t('game.next')}</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={[styles.button, { backgroundColor: colors.secondary }]}
            onPress={handleRestart}
          >
            <Text style={styles.buttonText}>{t('game.restart')}</Text>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 16,
    paddingTop: 8,
    borderBottomWidth: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
  },
  backButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignSelf: 'center',
  },
  backButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  card: {
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    minHeight: 200,
  },
  paragraphNumber: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 16,
    textAlign: 'center',
  },
  paragraph: {
    fontSize: 18,
    lineHeight: 28,
    textAlign: 'justify',
  },
  actions: {
    padding: 20,
    paddingBottom: 32,
  },
  button: {
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default GameScreen;

