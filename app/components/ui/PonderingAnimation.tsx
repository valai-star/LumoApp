import React, { useEffect, useRef } from 'react';
import { Animated, View } from 'react-native';
import { useAvatarStore } from '../../../store/useAvatarStore';

export const PonderingAnimation = () => {
  const isPondering =
    useAvatarStore(s => s.isPondering);

  const dot1 = useRef(new Animated.Value(0)).current;
  const dot2 = useRef(new Animated.Value(0)).current;
  const dot3 = useRef(new Animated.Value(0)).current;

  const ponderSequence = Animated.sequence([
    Animated.timing(dot1, {
      toValue: -8, duration: 300,
      useNativeDriver: true,
    }),
    Animated.timing(dot2, {
      toValue: -8, duration: 300,
      useNativeDriver: true,
    }),
    Animated.timing(dot3, {
      toValue: -8, duration: 300,
      useNativeDriver: true,
    }),
    Animated.parallel([
      Animated.timing(dot1, {
        toValue: 0, duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(dot2, {
        toValue: 0, duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(dot3, {
        toValue: 0, duration: 300,
        useNativeDriver: true,
      }),
    ]),
  ]);

  useEffect(() => {
    if (isPondering) {
      Animated.loop(ponderSequence).start();
    } else {
      dot1.setValue(0);
      dot2.setValue(0);
      dot3.setValue(0);
    }
  }, [isPondering]);

  if (!isPondering) return null;

  return (
    <View style={{
      flexDirection:  'row',
      gap:            6,
      alignItems:     'center',
      justifyContent: 'center',
      height:         24,
    }}>
      {[dot1, dot2, dot3].map((dot, i) => (
        <Animated.View
          key={i}
          style={{
            width:           10,
            height:          10,
            borderRadius:    5,
            backgroundColor: '#FFFFFF',
            transform:       [{ translateY: dot }],
          }}
        />
      ))}
    </View>
  );
};