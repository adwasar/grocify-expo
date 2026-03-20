import React, { ReactNode } from 'react';
import { StyleProp, StyleSheet, Text, TextStyle } from 'react-native';

interface Props {
  children: ReactNode;
  type?: 'title' | 'link';
  style?: StyleProp<TextStyle>;
}

const AppText = ({ type, style, children }: Props) => {
  let typeStyle = {};

  if (type === 'title') typeStyle = styles.title;
  if (type === 'link') typeStyle = styles.link;

  return <Text style={[styles.base, typeStyle, style]}>{children}</Text>;
};

export default AppText;

const styles = StyleSheet.create({
  base: {
    fontSize: 16,
    color: '#000',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  link: {
    color: '#3b82f6',
    textDecorationLine: 'underline',
  },
});
