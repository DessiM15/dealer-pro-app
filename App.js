import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  ImageBackground,
  SafeAreaView,
  Dimensions,
  StatusBar,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import AuthScreen from './AuthScreen';
import BlackjackScreen from './BlackjackScreen';

const { width, height } = Dimensions.get('window');

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('onboarding');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userPlan, setUserPlan] = useState('play'); // 'play' or 'pro'

  const handleAuthenticate = (plan = 'pro') => {
    setIsAuthenticated(true);
    setUserPlan(plan);
    setCurrentScreen('home');
  };

  const OnboardingScreen = () => (
    <View style={styles.container}>
      <ImageBackground
        source={{ uri: 'https://images.unsplash.com/photo-1596838132731-3301c3fd4317?w=800' }}
        style={styles.backgroundImage}
      >
        <LinearGradient
          colors={['rgba(0,0,0,0.3)', 'rgba(0,0,0,0.9)']}
          style={styles.gradient}
        >
          <View style={styles.onboardingContent}>
            <Text style={styles.logo}>DealerPro</Text>
            <View style={styles.onboardingTextContainer}>
              <Text style={styles.onboardingTitle}>
                Master Casino Dealing Like a Pro
              </Text>
              <Text style={styles.onboardingSubtitle}>
                Learn from Vegas professionals. Train with AI. Get certified.
                Save thousands on dealing school.
              </Text>
            </View>
            
            <View style={styles.featureContainer}>
              <View style={styles.featureItem}>
                <Text style={styles.featureIcon}>🎰</Text>
                <Text style={styles.featureText}>15+ Games</Text>
              </View>
              <View style={styles.featureItem}>
                <Text style={styles.featureIcon}>🤖</Text>
                <Text style={styles.featureText}>AI Coach</Text>
              </View>
              <View style={styles.featureItem}>
                <Text style={styles.featureIcon}>🏆</Text>
                <Text style={styles.featureText}>Certified</Text>
              </View>
            </View>

            <TouchableOpacity 
              style={styles.primaryButton}
              onPress={() => setCurrentScreen('auth')}
            >
              <LinearGradient
                colors={['#6B46C1', '#2563EB']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.gradientButton}
              >
                <Text style={styles.primaryButtonText}>Start Learning - $10/mo</Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => {
              setUserPlan('play');
              setIsAuthenticated(true);
              setCurrentScreen('home');
            }}>
              <Text style={styles.secondaryButtonText}>Try Play Mode</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </ImageBackground>
    </View>
  );

  const HomeScreen = () => (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.homeContainer}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Welcome back</Text>
            <Text style={styles.userName}>Future Dealer</Text>
            {userPlan === 'play' && (
              <Text style={styles.planBadge}>PLAY MODE</Text>
            )}
          </View>
          <TouchableOpacity style={styles.profileButton}>
            <Text style={styles.profileEmoji}>👤</Text>
          </TouchableOpacity>
        </View>

        {userPlan === 'play' && (
          <TouchableOpacity 
            style={styles.upgradeCard}
            onPress={() => setCurrentScreen('auth')}
          >
            <LinearGradient
              colors={['#6B46C1', '#2563EB']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.upgradeGradient}
            >
              <Text style={styles.upgradeText}>🔓 Unlock All Features</Text>
              <Text style={styles.upgradeSubtext}>Get full access for $10/month</Text>
            </LinearGradient>
          </TouchableOpacity>
        )}

        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Hours Trained</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Games Learned</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>0%</Text>
            <Text style={styles.statLabel}>Accuracy</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Casino Games</Text>
        
        {gameCards.map((game, index) => (
          <TouchableOpacity 
            key={index} 
            style={styles.gameCard}
            onPress={() => {
              if (userPlan === 'play') {
                Alert.alert('Play Mode', `Opening ${game.name} game (coming soon!)`);
              } else if (userPlan === 'pro') {
                if (game.name === 'Blackjack') {
                  setCurrentScreen('blackjack');
                } else {
                  Alert.alert('Coming Soon', `Training module for ${game.name} coming soon!`);
                }
              }
            }}
          >
            <LinearGradient
              colors={game.colors}
              style={styles.gameCardGradient}
            >
              <View style={styles.gameCardContent}>
                <Text style={styles.gameEmoji}>{game.emoji}</Text>
                <View style={styles.gameInfo}>
                  <Text style={styles.gameName}>{game.name}</Text>
                  <Text style={styles.gameDescription}>
                    {userPlan === 'play' ? '🎮 Play as a player' : '🎓 Learn to deal professionally'}
                  </Text>
                  <View style={styles.gameMeta}>
                    <Text style={styles.difficulty}>
                      {userPlan === 'play' ? 'Play Mode' : game.difficulty}
                    </Text>
                    <Text style={styles.duration}>
                      {userPlan === 'play' ? 'Free' : game.duration}
                    </Text>
                  </View>
                </View>
              </View>
            </LinearGradient>
          </TouchableOpacity>
        ))}

        <TouchableOpacity 
          style={styles.aiCoachCard}
          disabled={userPlan === 'play'}
        >
          <LinearGradient
            colors={userPlan === 'play' ? ['#1E293B', '#1E293B'] : ['#9333EA', '#EC4899']}
            style={[styles.aiCoachGradient, userPlan === 'play' && styles.lockedCard]}
          >
            <Text style={styles.aiCoachEmoji}>🤖</Text>
            <Text style={styles.aiCoachTitle}>
              {userPlan === 'play' ? '🔒 AI Coach - Pro Only' : 'AI Practice Mode'}
            </Text>
            <Text style={styles.aiCoachDescription}>
              {userPlan === 'play' 
                ? 'Upgrade to get AI feedback on your dealing'
                : 'Record yourself dealing and get instant feedback'}
            </Text>
            {userPlan === 'pro' && (
              <View style={styles.aiCoachButton}>
                <Text style={styles.aiCoachButtonText}>Start Session</Text>
              </View>
            )}
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );

  // Render the appropriate screen
  if (currentScreen === 'onboarding') {
    return (
      <>
        <StatusBar barStyle="light-content" />
        <OnboardingScreen />
      </>
    );
  } else if (currentScreen === 'auth') {
    return (
      <>
        <StatusBar barStyle="light-content" />
        <AuthScreen onAuthenticate={handleAuthenticate} />
      </>
    );
  } else if (currentScreen === 'blackjack') {
    return (
      <>
        <StatusBar barStyle="light-content" />
        <BlackjackScreen onBack={() => setCurrentScreen('home')} />
      </>
    );
  } else {
    return (
      <>
        <StatusBar barStyle="light-content" />
        <HomeScreen />
      </>
    );
  }
}

const gameCards = [
  {
    name: 'Blackjack',
    emoji: '🃏',
    description: 'Master the most popular casino card game',
    difficulty: 'Beginner',
    duration: '2 weeks',
    colors: ['#1E293B', '#475569']
  },
  {
    name: 'Texas Hold\'em',
    emoji: '♠️',
    description: 'Learn professional poker dealing techniques',
    difficulty: 'Intermediate',
    duration: '4 weeks',
    colors: ['#991B1B', '#DC2626']
  },
  {
    name: 'Roulette',
    emoji: '🎰',
    description: 'Spin the wheel like a Vegas pro',
    difficulty: 'Beginner',
    duration: '1 week',
    colors: ['#166534', '#16A34A']
  },
  {
    name: 'Craps',
    emoji: '🎲',
    description: 'Navigate the most exciting dice game',
    difficulty: 'Advanced',
    duration: '6 weeks',
    colors: ['#1E3A8A', '#2563EB']
  },
  {
    name: 'Baccarat',
    emoji: '💎',
    description: 'Deal the high-roller favorite',
    difficulty: 'Intermediate',
    duration: '3 weeks',
    colors: ['#7C2D12', '#EA580C']
  },
  {
    name: 'Three Card Poker',
    emoji: '🎯',
    description: 'Fast-paced poker variant',
    difficulty: 'Beginner',
    duration: '1 week',
    colors: ['#581C87', '#9333EA']
  }
];

// All the styles remain the same as before
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F1F',
  },
  backgroundImage: {
    flex: 1,
    width: width,
    height: height,
  },
  gradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  onboardingContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  logo: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 20,
    letterSpacing: 2,
  },
  onboardingTextContainer: {
    marginBottom: 40,
    alignItems: 'center',
  },
  onboardingTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 15,
    lineHeight: 40,
  },
  onboardingSubtitle: {
    fontSize: 16,
    color: '#94A3B8',
    textAlign: 'center',
    lineHeight: 24,
  },
  featureContainer: {
    flexDirection: 'row',
    marginBottom: 50,
  },
  featureItem: {
    alignItems: 'center',
    marginHorizontal: 20,
  },
  featureIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  featureText: {
    color: '#CBD5E1',
    fontSize: 14,
  },
  primaryButton: {
    width: '100%',
    marginBottom: 20,
  },
  gradientButton: {
    paddingVertical: 18,
    paddingHorizontal: 40,
    borderRadius: 30,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  secondaryButtonText: {
    color: '#64748B',
    fontSize: 16,
  },
  homeContainer: {
    flex: 1,
    backgroundColor: '#0F0F1F',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 30,
  },
  greeting: {
    color: '#64748B',
    fontSize: 14,
  },
  userName: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '600',
    marginTop: 4,
  },
  planBadge: {
    color: '#FBB040',
    fontSize: 11,
    fontWeight: 'bold',
    marginTop: 4,
  },
  profileButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#1E293B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileEmoji: {
    fontSize: 24,
  },
  upgradeCard: {
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 16,
    overflow: 'hidden',
  },
  upgradeGradient: {
    padding: 20,
    alignItems: 'center',
  },
  upgradeText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  upgradeSubtext: {
    color: '#E2E8F0',
    fontSize: 14,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  statCard: {
    backgroundColor: '#1E293B',
    padding: 15,
    borderRadius: 16,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 5,
  },
  statNumber: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    color: '#64748B',
    fontSize: 12,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '600',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  gameCard: {
    marginHorizontal: 20,
    marginBottom: 15,
    borderRadius: 16,
    overflow: 'hidden',
  },
  gameCardGradient: {
    padding: 20,
  },
  gameCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  gameEmoji: {
    fontSize: 40,
    marginRight: 15,
  },
  gameInfo: {
    flex: 1,
  },
  gameName: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  gameDescription: {
    color: '#CBD5E1',
    fontSize: 14,
    marginBottom: 8,
  },
  gameMeta: {
    flexDirection: 'row',
  },
  difficulty: {
    color: '#94A3B8',
    fontSize: 12,
    marginRight: 15,
  },
  duration: {
    color: '#94A3B8',
    fontSize: 12,
  },
  lockedCard: {
    opacity: 0.5,
  },
  aiCoachCard: {
    marginHorizontal: 20,
    marginTop: 10,
    marginBottom: 30,
    borderRadius: 20,
    overflow: 'hidden',
  },
  aiCoachGradient: {
    padding: 25,
    alignItems: 'center',
  },
  aiCoachEmoji: {
    fontSize: 48,
    marginBottom: 15,
  },
  aiCoachTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  aiCoachDescription: {
    color: '#E2E8F0',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 20,
  },
  aiCoachButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 20,
  },
  aiCoachButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});