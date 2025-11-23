import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { useApp } from '../contexts/AppContext';

const WelcomeScreen: React.FC = () => {
  const { language, theme, setLanguage, setTheme, t, colors } = useApp();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]}>
          {t('welcome.title')}
        </Text>

        <View style={styles.section}>
          <Text style={[styles.label, { color: colors.text }]}>
            {t('welcome.selectLanguage')}
          </Text>
          <View style={styles.optionsRow}>
            <TouchableOpacity
              style={[
                styles.optionButton,
                {
                  backgroundColor: language === 'en' ? colors.primary : colors.card,
                  borderColor: colors.border,
                },
              ]}
              onPress={() => setLanguage('en')}
            >
              <Text
                style={[
                  styles.optionText,
                  {
                    color: language === 'en' ? '#ffffff' : colors.text,
                  },
                ]}
              >
                {t('welcome.english')}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.optionButton,
                {
                  backgroundColor: language === 'pl' ? colors.primary : colors.card,
                  borderColor: colors.border,
                },
              ]}
              onPress={() => setLanguage('pl')}
            >
              <Text
                style={[
                  styles.optionText,
                  {
                    color: language === 'pl' ? '#ffffff' : colors.text,
                  },
                ]}
              >
                {t('welcome.polish')}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.label, { color: colors.text }]}>
            {t('welcome.selectTheme')}
          </Text>
          <View style={styles.optionsRow}>
            <TouchableOpacity
              style={[
                styles.optionButton,
                {
                  backgroundColor: theme === 'light' ? colors.primary : colors.card,
                  borderColor: colors.border,
                },
              ]}
              onPress={() => setTheme('light')}
            >
              <Text
                style={[
                  styles.optionText,
                  {
                    color: theme === 'light' ? '#ffffff' : colors.text,
                  },
                ]}
              >
                {t('welcome.light')}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.optionButton,
                {
                  backgroundColor: theme === 'dark' ? colors.primary : colors.card,
                  borderColor: colors.border,
                },
              ]}
              onPress={() => setTheme('dark')}
            >
              <Text
                style={[
                  styles.optionText,
                  {
                    color: theme === 'dark' ? '#ffffff' : colors.text,
                  },
                ]}
              >
                {t('welcome.dark')}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 48,
  },
  section: {
    marginBottom: 32,
  },
  label: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
    textAlign: 'center',
  },
  optionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    gap: 16,
  },
  optionButton: {
    flex: 1,
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionText: {
    fontSize: 16,
    fontWeight: '600',
  },
});

export default WelcomeScreen;

