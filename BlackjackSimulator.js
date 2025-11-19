import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function BlackjackSimulator({ onBack }) {
  const [gameState, setGameState] = useState('waiting'); // waiting, dealing, decision, feedback
  const [dealerCards, setDealerCards] = useState([]);
  const [players, setPlayers] = useState([
    { id: 1, name: 'Player 1', cards: [], bet: 25, status: 'active', decision: '' },
    { id: 2, name: 'Player 2', cards: [], bet: 50, status: 'active', decision: '' },
    { id: 3, name: 'Player 3', cards: [], bet: 100, status: 'active', decision: '' },
  ]);
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [score, setScore] = useState(100);
  const [scenario, setScenario] = useState(null);
  const [timer, setTimer] = useState(10);
  const [dealingSpeed, setDealingSpeed] = useState(0);

  // Card deck
  const createCard = () => {
    const suits = ['♠', '♥', '♦', '♣'];
    const values = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
    return {
      suit: suits[Math.floor(Math.random() * suits.length)],
      value: values[Math.floor(Math.random() * values.length)],
    };
  };

  const getCardValue = (card) => {
    if (card.value === 'A') return 11;
    if (['J', 'Q', 'K'].includes(card.value)) return 10;
    return parseInt(card.value);
  };

  const calculateHandValue = (cards) => {
    let value = cards.reduce((sum, card) => sum + getCardValue(card), 0);
    let aces = cards.filter(card => card.value === 'A').length;
    
    while (value > 21 && aces > 0) {
      value -= 10;
      aces--;
    }
    
    return value;
  };

  // Training Scenarios
  const scenarios = [
    {
      id: 1,
      title: 'Insurance Decision',
      setup: () => {
        setDealerCards([{ suit: '♠', value: 'A' }, { suit: '?', value: '?' }]);
        const newPlayers = players.map(p => ({
          ...p,
          cards: [createCard(), createCard()],
        }));
        setPlayers(newPlayers);
      },
      question: 'Dealer shows Ace. What should you do?',
      options: [
        { text: 'Offer insurance to all players', correct: true, feedback: 'Correct! Always offer insurance when showing an Ace.' },
        { text: 'Check for blackjack immediately', correct: false, feedback: 'Incorrect. Offer insurance first, then check.' },
        { text: 'Continue dealing', correct: false, feedback: 'Incorrect. Insurance must be offered with dealer Ace.' },
      ],
    },
    {
      id: 2,
      title: 'Split Decision',
      setup: () => {
        setDealerCards([{ suit: '♥', value: '7' }, { suit: '?', value: '?' }]);
        const newPlayers = [...players];
        newPlayers[0].cards = [{ suit: '♠', value: '8' }, { suit: '♥', value: '8' }];
        setPlayers(newPlayers);
      },
      question: 'Player 1 has pair of 8s and wants to split. What do you need?',
      options: [
        { text: 'Require matching bet for split hand', correct: true, feedback: 'Correct! Split requires matching the original bet.' },
        { text: 'Allow split without additional bet', correct: false, feedback: 'Incorrect. Splits always require matching bet.' },
        { text: 'Deny the split', correct: false, feedback: 'Incorrect. Players can split pairs.' },
      ],
    },
    {
      id: 3,
      title: 'Blackjack Payout',
      setup: () => {
        setDealerCards([{ suit: '♦', value: '9' }, { suit: '♣', value: '7' }]);
        const newPlayers = [...players];
        newPlayers[1].cards = [{ suit: '♠', value: 'A' }, { suit: '♥', value: 'K' }];
        setPlayers(newPlayers);
      },
      question: 'Player 2 has Blackjack with $50 bet. What is the payout?',
      options: [
        { text: 'Pay $75 (3:2)', correct: true, feedback: 'Correct! Blackjack pays 3:2, so $50 wins $75.' },
        { text: 'Pay $50 (1:1)', correct: false, feedback: 'Incorrect. Blackjack pays 3:2, not even money.' },
        { text: 'Pay $100 (2:1)', correct: false, feedback: 'Incorrect. Blackjack pays 3:2, not 2:1.' },
      ],
    },
  ];

  // Start new training round
  const startNewRound = () => {
    const randomScenario = scenarios[Math.floor(Math.random() * scenarios.length)];
    setScenario(randomScenario);
    randomScenario.setup();
    setGameState('decision');
    setTimer(10);
  };

  // Handle decision
  const handleDecision = (option) => {
    if (option.correct) {
      setScore(score + 10);
      Alert.alert('Correct! ✅', option.feedback, [
        { text: 'Next Scenario', onPress: startNewRound }
      ]);
    } else {
      setScore(Math.max(0, score - 5));
      Alert.alert('Incorrect ❌', option.feedback, [
        { text: 'Try Again', onPress: () => {} }
      ]);
    }
  };

  // Timer countdown
  useEffect(() => {
    if (gameState === 'decision' && timer > 0) {
      const interval = setInterval(() => {
        setTimer(t => t - 1);
      }, 1000);
      return () => clearInterval(interval);
    } else if (timer === 0) {
      Alert.alert('Time\'s Up! ⏰', 'In a real casino, quick decisions are crucial. -5 points.', [
        { text: 'Next', onPress: startNewRound }
      ]);
      setScore(Math.max(0, score - 5));
    }
  }, [timer, gameState]);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Dealer Simulation</Text>
        <View style={styles.scoreContainer}>
          <Text style={styles.scoreText}>Score: {score}</Text>
        </View>
      </View>

      {/* Timer Bar */}
      {gameState === 'decision' && (
        <View style={styles.timerContainer}>
          <View style={styles.timerBar}>
            <LinearGradient
              colors={timer > 5 ? ['#10B981', '#059669'] : ['#EF4444', '#DC2626']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={[styles.timerFill, { width: `${(timer / 10) * 100}%` }]}
            />
          </View>
          <Text style={styles.timerText}>{timer}s</Text>
        </View>
      )}

      <ScrollView style={styles.gameArea}>
        {/* Dealer Area */}
        <View style={styles.dealerArea}>
          <Text style={styles.areaLabel}>DEALER</Text>
          <View style={styles.cardsContainer}>
            {dealerCards.map((card, index) => (
              <View key={index} style={styles.card}>
                <Text style={[
                  styles.cardText,
                  ['♥', '♦'].includes(card.suit) && styles.redCard
                ]}>
                  {card.value === '?' ? '?' : `${card.value}${card.suit}`}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Players Area */}
        <View style={styles.playersArea}>
          {players.map((player, index) => (
            <View key={player.id} style={[
              styles.playerSpot,
              currentPlayerIndex === index && styles.activePlayer
            ]}>
              <Text style={styles.playerName}>{player.name}</Text>
              <Text style={styles.playerBet}>${player.bet}</Text>
              <View style={styles.playerCards}>
                {player.cards.map((card, cardIndex) => (
                  <View key={cardIndex} style={styles.smallCard}>
                    <Text style={[
                      styles.smallCardText,
                      ['♥', '♦'].includes(card.suit) && styles.redCard
                    ]}>
                      {card.value}{card.suit}
                    </Text>
                  </View>
                ))}
              </View>
              {player.cards.length > 0 && (
                <Text style={styles.handValue}>
                  Value: {calculateHandValue(player.cards)}
                </Text>
              )}
            </View>
          ))}
        </View>

        {/* Scenario Question */}
        {gameState === 'decision' && scenario && (
          <View style={styles.scenarioContainer}>
            <Text style={styles.scenarioTitle}>{scenario.title}</Text>
            <Text style={styles.scenarioQuestion}>{scenario.question}</Text>
            
            <View style={styles.optionsContainer}>
              {scenario.options.map((option, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.optionButton}
                  onPress={() => handleDecision(option)}
                >
                  <LinearGradient
                    colors={['#1E293B', '#334155']}
                    style={styles.optionGradient}
                  >
                    <Text style={styles.optionText}>{option.text}</Text>
                  </LinearGradient>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* Start Button */}
        {gameState === 'waiting' && (
          <View style={styles.startContainer}>
            <Text style={styles.welcomeText}>
              Welcome to Dealer Simulation Training! 
              {'\n\n'}
              You'll face real casino scenarios and make quick decisions.
              Answer correctly to earn points!
            </Text>
            <TouchableOpacity onPress={startNewRound}>
              <LinearGradient
                colors={['#6B46C1', '#2563EB']}
                style={styles.startButton}
              >
                <Text style={styles.startButtonText}>Start Training</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>

      {/* Performance Stats */}
      <View style={styles.statsBar}>
        <View style={styles.stat}>
          <Text style={styles.statLabel}>Accuracy</Text>
          <Text style={styles.statValue}>--</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statLabel}>Speed</Text>
          <Text style={styles.statValue}>--</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statLabel}>Streak</Text>
          <Text style={styles.statValue}>0</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F1F',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#1E293B',
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    borderRadius: 12,
  },
  backArrow: {
    color: '#FFFFFF',
    fontSize: 24,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '600',
  },
  scoreContainer: {
    backgroundColor: '#166534',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  scoreText: {
    color: '#4ADE80',
    fontWeight: '600',
  },
  timerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  timerBar: {
    flex: 1,
    height: 8,
    backgroundColor: '#1E293B',
    borderRadius: 4,
    overflow: 'hidden',
    marginRight: 10,
  },
  timerFill: {
    height: '100%',
  },
  timerText: {
    color: '#FFFFFF',
    fontWeight: '600',
    minWidth: 30,
  },
  gameArea: {
    flex: 1,
  },
  dealerArea: {
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#1E293B',
  },
  areaLabel: {
    color: '#64748B',
    fontSize: 12,
    marginBottom: 10,
  },
  cardsContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  card: {
    width: 60,
    height: 84,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#334155',
  },
  cardText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000000',
  },
  redCard: {
    color: '#DC2626',
  },
  playersArea: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 20,
  },
  playerSpot: {
    alignItems: 'center',
    padding: 10,
    borderRadius: 12,
    backgroundColor: '#1E293B',
    minWidth: 100,
  },
  activePlayer: {
    borderWidth: 2,
    borderColor: '#2563EB',
  },
  playerName: {
    color: '#FFFFFF',
    fontSize: 12,
    marginBottom: 4,
  },
  playerBet: {
    color: '#4ADE80',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  playerCards: {
    flexDirection: 'row',
    gap: 4,
    marginBottom: 4,
  },
  smallCard: {
    width: 35,
    height: 45,
    backgroundColor: '#FFFFFF',
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  smallCardText: {
    fontSize: 11,
    fontWeight: '600',
  },
  handValue: {
    color: '#94A3B8',
    fontSize: 11,
  },
  scenarioContainer: {
    padding: 20,
  },
  scenarioTitle: {
    color: '#FBB040',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
  },
  scenarioQuestion: {
    color: '#FFFFFF',
    fontSize: 16,
    marginBottom: 20,
    lineHeight: 22,
  },
  optionsContainer: {
    gap: 12,
  },
  optionButton: {
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 10,
  },
  optionGradient: {
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  optionText: {
    color: '#FFFFFF',
    fontSize: 15,
  },
  startContainer: {
    padding: 40,
    alignItems: 'center',
  },
  welcomeText: {
    color: '#94A3B8',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 24,
  },
  startButton: {
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 12,
  },
  startButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  statsBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 15,
    backgroundColor: '#1E293B',
    borderTopWidth: 1,
    borderTopColor: '#334155',
  },
  stat: {
    alignItems: 'center',
  },
  statLabel: {
    color: '#64748B',
    fontSize: 11,
  },
  statValue: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 2,
  },
});