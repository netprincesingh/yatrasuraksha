import React from "react";
import {View, Text, StyleSheet, } from "react-native";

const StatCard = ({ count, label, color }) => {
  return (
    <View style={styles.card}>
      <Text style={[styles.countText, { color: color }]}>{count}</Text>
      <Text style={styles.labelText}>{label}</Text>
    </View>
  );
};


const FlexBox = () => {

    return(
        <View style={styles.container}>
      <View style={styles.row}>
        <StatCard count="12" label="Places Visited" color="#4A90E2" />
        <StatCard count="8" label="Countries" color="#2E8B57" />
      </View>
      <View style={styles.row}>
        <StatCard count="156" label="Translations" color="#9013FE" />
        <StatCard count="3" label="Safety Alerts" color="#D0021B" />
      </View>
    </View>
    );
}

const styles = StyleSheet.create({
    container: {
    marginTop:30,
    
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 20,
    paddingHorizontal: 16,
    marginHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'center',
   
  },
  countText: {
    fontSize: 28,
    fontWeight: '400',
    marginBottom: 4,
  },
  labelText: {
    fontSize: 14,
    color: '#6c757d', 
  },
});

export default FlexBox;