'use client';
import React from 'react';
import { Document, Page, Text, View, StyleSheet, Image } from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    fontFamily: 'Helvetica',
    fontSize: 12,
  },
  section: {
    margin: 10,
    padding: 10,
    flexDirection: 'column', // ensure vertical stacking
    flexGrow: 1,
  },
  header: {
    backgroundColor: '#ffffff',
    padding: 10,
    textAlign: 'center',
    fontSize: 30,
  },
  sidebar: {
    width: '40%',
    backgroundColor: '#f0f0f0',
    padding: 10,
    borderRight: '1px solid #7d6608',
  },
  title: {
    fontSize: 15,
    marginBottom: 10,
    color: '#7d6608',
    textDecoration: 'underline',
    textDecorationColor: '#7d6608',
    marginTop: 10,
  },
  listItem: {
    marginBottom: 5,
  },
});

const ModelCompCard = ({ modelDetails }) => {
  const education = modelDetails?.eduInfo || [];
  const workExperience = modelDetails?.workInfo || [];
  const skills = modelDetails?.skillInfo || [];
  const mainImage = modelDetails?.mediaInfo?.mainImage || "";

  return (
    <Document
      title={`CompCard - ${modelDetails.basicInfo.firstname} ${modelDetails.basicInfo.lastname}`}
    >
      <Page size="A4" style={styles.page}>
        <View style={styles.sidebar}>
          {/* Image */}
          <View style={{ marginBottom: 10 }}>
            <Image src={mainImage || "https://unsplash.com/photos/a-bunch-of-balloons-that-are-shaped-like-email-7NT4EDSI5Ok"} />
          </View>

          {/* Contact */}
          <View>
            <Text style={styles.title}>Contact</Text>
            <Text>Email: {modelDetails.user.email}</Text>
          </View>

          {/* Education */}
          <View>
            <Text style={styles.title}>Education</Text>
            {education.map((edu, idx) => (
              <View key={idx} style={styles.listItem}>
                <Text>{edu.degree} in {edu.fieldOfStudy}</Text>
                <Text>{edu.schoolName}, {edu.schoolLocation}</Text>
                <Text>{edu.fromYear} - {edu.toYear}</Text>
              </View>
            ))}
          </View>

          {/* Skills */}
          <View>
            <Text style={styles.title}>Skills</Text>
            {skills.map((skill, idx) => (
              <Text key={idx}>• {skill}</Text>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          {/* Header */}
          <View>
            <Text style={styles.header}>
              {modelDetails.basicInfo.firstname.toUpperCase()} {modelDetails.basicInfo.lastname.toUpperCase()}
            </Text>
            <Text style={{ padding: 10 }}>Fashion Model</Text>
          </View>

          {/* Summary */}
          <View>
            <Text style={styles.title}>Professional Summary</Text>
            <Text wrap={true}>
              A confident and experienced model with diverse exposure to international productions, 
              especially skilled in posing, ramp walk, and performing under high-pressure conditions.
            </Text>
          </View>

          {/* Experience */}
          <View>
            <Text style={styles.title}>Experience</Text>
            {workExperience.map((exp, idx) => (
              <View key={idx} style={styles.listItem}>
                <Text>{exp.role} – {exp.title}</Text>
                <Text>{exp.company}, {exp.location}</Text>
                <Text>{exp.contentType} | {exp.year}</Text>
              </View>
            ))}
          </View>
        </View>
      </Page>
    </Document>
  );
};

export default ModelCompCard;
