import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import BlackjackSimulator from './BlackjackSimulator';

export default function BlackjackScreen({ onBack }) {
  const [currentLesson, setCurrentLesson] = useState(0);
  const [showSimulator, setShowSimulator] = useState(false);
  
  const lessons = [
    {
      title: 'Game Basics',
      icon: '📚',
      topics: ['Rules', 'Card Values', 'Objective', 'Table Layout']
    },
    {
      title: 'Dealing Mechanics',
      icon: '🤚',
      topics: ['Shuffling', 'Card Pitch', 'Burn Cards', 'Hand Signals']
    },
    {
      title: 'Betting & Payouts',
      icon: '💰',
      topics: ['Chip Handling', 'Bet Collection', 'Blackjack Pays', 'Insurance']
    },
    {
      title: 'Advanced Procedures',
      icon: '⚡',
      topics: ['Splits', 'Double Down', 'Surrender', 'Side Bets']
    },
    {
      title: 'Security & Standards',
      icon: '🔒',
      topics: ['Card Protection', 'Clearing Hands', 'Vegas Standards', 'Common Mistakes']
    },
    {
      title: 'Practice Test',
      icon: '✅',
      topics: ['Timed Dealing', 'Scenario Practice', 'Certification Prep']
    }
  ];

  if (showSimulator) {
    return <BlackjackSimulator onBack={() => setShowSimulator(false)} />;
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack} style={styles.backButton}>
            <Text style={styles.backArrow}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Blackjack Training</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Progress Bar */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <LinearGradient
              colors={['#6B46C1', '#2563EB']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={[styles.progressFill, { width: `${(currentLesson / lessons.length) * 100}%` }]}
            />
          </View>
          <Text style={styles.progressText}>
            {currentLesson} of {lessons.length} modules completed
          </Text>
        </View>

        {/* Vegas Requirements Card */}
        <View style={styles.requirementsCard}>
          <LinearGradient
            colors={['#991B1B', '#DC2626']}
            style={styles.requirementsGradient}
          >
            <Text style={styles.requirementsTitle}>🎰 Vegas Requirements</Text>
            <Text style={styles.requirementsText}>
              • 21+ years old{'\n'}
              • 40 hours minimum dealing experience{'\n'}
              • Pass written exam (80%+){'\n'}
              • Pass practical dealing test
            </Text>
          </LinearGradient>
        </View>

        {/* Lesson Modules */}
        <Text style={styles.sectionTitle}>Training Modules</Text>
        {lessons.map((lesson, index) => (
          <TouchableOpacity 
            key={index}
            style={styles.lessonCard}
            onPress={() => setCurrentLesson(index)}
          >
            <View style={styles.lessonContent}>
              <View style={styles.lessonIcon}>
                <Text style={styles.lessonEmoji}>{lesson.icon}</Text>
              </View>
              <View style={styles.lessonInfo}>
                <Text style={styles.lessonTitle}>{lesson.title}</Text>
                <View style={styles.topicsContainer}>
                  {lesson.topics.map((topic, i) => (
                    <Text key={i} style={styles.topicTag}>{topic}</Text>
                  ))}
                </View>
              </View>
              <View style={styles.lessonStatus}>
                {index < currentLesson && <Text style={styles.checkmark}>✓</Text>}
                {index === currentLesson && (
                  <View style={styles.currentIndicator}>
                    <Text style={styles.currentText}>Current</Text>
                  </View>
                )}
                {index > currentLesson && <Text style={styles.locked}>🔒</Text>}
              </View>
            </View>
          </TouchableOpacity>
        ))}

        {/* Quick Actions */}
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickActions}>
          <TouchableOpacity 
            style={styles.actionCard}
            onPress={() => setShowSimulator(true)}
          >
            <LinearGradient
              colors={['#059669', '#10B981']}
              style={styles.actionGradient}
            >
              <Text style={styles.actionEmoji}>🎯</Text>
              <Text style={styles.actionTitle}>Practice Mode</Text>
              <Text style={styles.actionDesc}>Deal virtual hands</Text>
            </LinearGradient>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionCard}>
            <LinearGradient
              colors={['#7C3AED', '#A855F7']}
              style={styles.actionGradient}
            >
              <Text style={styles.actionEmoji}>📹</Text>
              <Text style={styles.actionTitle}>Record Deal</Text>
              <Text style={styles.actionDesc}>Get AI feedback</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Tips Section */}
        <View style={styles.tipsCard}>
          <Text style={styles.tipsTitle}>💡 Pro Tip</Text>
          <Text style={styles.tipsText}>
            Always announce "Blackjack" clearly when dealing a natural 21. 
            In Vegas, dealers must make all announcements loud enough for 
            the pit boss to hear from 10 feet away.
          </Text>
        </View>
      </ScrollView>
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
  placeholder: {
    width: 40,
  },
  progressContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#1E293B',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
  },
  progressText: {
    color: '#64748B',
    fontSize: 12,
  },
  requirementsCard: {
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 16,
    overflow: 'hidden',
  },
  requirementsGradient: {
    padding: 20,
  },
  requirementsTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  requirementsText: {
    color: '#FCA5A5',
    fontSize: 14,
    lineHeight: 20,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '600',
    paddingHorizontal: 20,
    marginBottom: 15,
    marginTop: 10,
  },
  lessonCard: {
    backgroundColor: '#1E293B',
    marginHorizontal: 20,
    marginBottom: 12,
    borderRadius: 16,
    padding: 16,
  },
  lessonContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  lessonIcon: {
    width: 50,
    height: 50,
    backgroundColor: '#334155',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  lessonEmoji: {
    fontSize: 24,
  },
  lessonInfo: {
    flex: 1,
  },
  lessonTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 6,
  },
  topicsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  topicTag: {
    color: '#64748B',
    fontSize: 11,
    marginRight: 8,
  },
  lessonStatus: {
    marginLeft: 10,
  },
  checkmark: {
    color: '#10B981',
    fontSize: 20,
  },
  currentIndicator: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  currentText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  locked: {
    fontSize: 20,
  },
  quickActions: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  actionCard: {
    flex: 1,
    marginHorizontal: 5,
    borderRadius: 16,
    overflow: 'hidden',
  },
  actionGradient: {
    padding: 20,
    alignItems: 'center',
  },
  actionEmoji: {
    fontSize: 32,
    marginBottom: 8,
  },
  actionTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  actionDesc: {
    color: '#E2E8F0',
    fontSize: 11,
  },
  tipsCard: {
    backgroundColor: '#1E293B',
    marginHorizontal: 20,
    marginBottom: 30,
    padding: 20,
    borderRadius: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#FBB040',
  },
  tipsTitle: {
    color: '#FBB040',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  tipsText: {
    color: '#94A3B8',
    fontSize: 14,
    lineHeight: 20,
  },
});