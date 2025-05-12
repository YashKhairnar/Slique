"use client"
import React, { useState, useEffect } from 'react'
import { Document, Page, Text, View, StyleSheet, Image } from "@react-pdf/renderer"

// Helper function to safely render a potentially complex value
const safeRender = (value: any): string => {
  if (value === null || value === undefined) {
    return ""
  }
  if (typeof value === "string" || typeof value === "number") {
    return value.toString()
  }
  if (typeof value === "object") {
    // Objects cannot be directly rendered, convert to string representation
    try {
      return JSON.stringify(value)
    } catch (e) {
      console.error("Cannot render object value:", value)
      return ""
    }
  }
  return ""
}

// Helper to extract a meaningful value from complex objects
const extractValue = (obj: any): string => {
  if (obj === null || obj === undefined) {
    return ""
  }

  if (typeof obj !== "object") {
    return safeRender(obj)
  }

  // Look for common field names in these objects
  const possibleFields = ["name", "value", "label", "text", "language", "nationality"]

  for (const field of possibleFields) {
    if (obj[field] !== undefined) {
      return safeRender(obj[field])
    }
  }

  // If we can't find a known field, take the second property value
  // (first is typically an ID)
  const values = Object.values(obj)
  if (values.length > 1) {
    return safeRender(values[1])
  }

  // Last resort, just stringify the object
  return safeRender(obj)
}

// Helper function to format image URL for better PDF compatibility and CORS handling
const formatImageUrl = (imageUrl: string | undefined): string => {
  if (!imageUrl) return ""

  try {
    // Check if the URL is from S3 (amazonaws.com) or another cloud provider
    const isS3OrCloudUrl = imageUrl.includes('amazonaws.com') || 
                          imageUrl.includes('cloudfront.net') || 
                          imageUrl.includes('blob.core.windows.net')

    // For S3 URLs, use a special proxy or direct approach to bypass CORS
    if (isS3OrCloudUrl) {
      console.log("Handling cloud storage URL with special CORS considerations")
      
      // Option 1: Add cache-busting parameter
      const urlWithCacheBust = `${imageUrl}${imageUrl.includes('?') ? '&' : '?'}cacheBust=${Date.now()}`
      
      // Option 2: You might need to use a CORS proxy in some environments
      // const corsProxyUrl = `https://your-cors-proxy.com/${encodeURIComponent(imageUrl)}`
      
      return urlWithCacheBust
    }

    // For regular URLs, just add cache busting
    return `${imageUrl}${imageUrl.includes('?') ? '&' : '?'}cacheBust=${Date.now()}`
  } catch (err) {
    console.error("Error formatting image URL:", err)
    return imageUrl || ""
  }
}

// Define styles for PDF document
const styles = StyleSheet.create({
  page: {
    flexDirection: "row",
    backgroundColor: "#ffffff",
    fontFamily: "Helvetica",
    padding: 0,
  },  leftColumn: {
    width: "35%",
    padding: 20,
    backgroundColor: "#f9f9f9",
    borderRightWidth: 1,
    borderRightColor: "#eaeaea",
    borderRightStyle: "solid",
  },
  rightColumn: {
    width: "65%",
    padding: 20,
  },
  profileImageContainer: {
    alignItems: "center",
    marginBottom: 20,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },  contactInfo: {
    marginBottom: 20,
    color: "black",
    borderTopWidth: 1, 
    borderTopColor: "#eaeaea",
    borderTopStyle: "solid",
    borderBottomWidth: 1,
    borderBottomColor: "#eaeaea",
    borderBottomStyle: "solid",
    paddingTop: 10,
    paddingBottom: 10,
  },
  contactItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
    paddingBottom: 5,
  },
  contactIcon: {
    width: 40,
    marginRight: 8,
    fontWeight: "bold",
    fontSize: 10,
    color: "#333333",
  },
  contactText: {
    fontSize: 10,
    color: "#666666",
  },  portfolioText: {
    fontSize: 10,
    color: "#666666",
    marginTop: 5,
  },
  sectionTitle: {
    fontSize: 12,
    color: "#a3a284",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 10,
    marginTop: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#eaeaea",
    paddingBottom: 5,
  },
  modelName: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 5,
    textTransform: "uppercase",
  },
  firstName: {
    color: "#333333",
  },
  lastName: {
    color: "#a3a284",
  },
  modelTitle: {
    fontSize: 14,
    color: "#333333",
    marginBottom: 20,
    textTransform: "uppercase",
  },
  summaryText: {
    fontSize: 10,
    color: "#666666",
    lineHeight: 1.5,
    marginBottom: 20,
  },
  experienceItem: {
    marginBottom: 15,
  },
  experienceDate: {
    fontSize: 10,
    color: "#a3a284",
    marginBottom: 3,
  },
  experienceTitle: {
    fontSize: 12,
    fontWeight: "bold",
    marginBottom: 3,
  },
  experienceCompany: {
    fontSize: 10,
    color: "#666666",
    marginBottom: 3,
  },
  bulletItem: {
    flexDirection: "row",
    marginBottom: 3,
  },
  bullet: {
    width: 10,
    fontSize: 10,
  },
  bulletText: {
    flex: 1,
    fontSize: 10,
    color: "#666666",
  },
  educationItem: {
    marginBottom: 10,
  },
  educationTitle: {
    fontSize: 11,
    fontWeight: "bold",
    marginBottom: 2,
  },
  educationSchool: {
    fontSize: 10,
    color: "#666666",
    marginBottom: 2,
  },
  educationDate: {
    fontSize: 10,
    color: "#666666",
    marginBottom: 2,
  },
  educationDetail: {
    fontSize: 9,
    color: "#666666",
    marginLeft: 10,
    marginTop: 2,
  },
  skillItem: {
    flexDirection: "row",
    marginBottom: 5,
  },
  skillBullet: {
    fontSize: 10,
    marginRight: 5,
  },
  skillText: {
    fontSize: 10,
    color: "#666666",
  },  agencyItem: {
    marginBottom: 15,
    paddingTop: 3,
    paddingBottom: 8,
  },
  agencyName: {
    fontSize: 12,
    fontWeight: "bold",
    marginBottom: 6,
    color: "#333333",
  },
  agencyDetail: {
    fontSize: 10,
    color: "#666666",
    marginBottom: 3,
    paddingTop: 2,
  },
  agencySection: {
    marginTop: 5,
    paddingTop: 3,
    paddingBottom: 3,
  },
  agencyContact: {
    fontSize: 10,
    color: "#a3a284",
    marginBottom: 3,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: "#eaeaea",
    marginVertical: 10,
  },
})

const ModelCompCard = ({ modelDetails }: { modelDetails: any }) => {
  // Parse arrays with safety checks
  const parseArray = (field: any): any[] => {
    if (!field) return []
    if (Array.isArray(field)) return field
    if (typeof field === "string") {
      try {
        const parsed = JSON.parse(field)
        return Array.isArray(parsed) ? parsed : []
      } catch (e) {
        console.error("Failed to parse array field:", e)
        return []
      }
    }
    return []
  }
  const education = parseArray(modelDetails?.eduInfo)
  const workExperience = parseArray(modelDetails?.workInfo)
  const skills = parseArray(modelDetails?.skillInfo)
  // Removing training array since we're replacing it with Agency Information

  // Handle fields that might be JSON strings instead of objects
  const parseJsonField = (field: any, defaultValue = {}) => {
    if (!field) return defaultValue
    if (typeof field === "string") {
      try {
        return JSON.parse(field)
      } catch (e) {
        console.error("Failed to parse field:", e)
        return defaultValue
      }
    }
    return field
  }

  // Ensure we have properly parsed JSON objects
  const basicInfo = parseJsonField(modelDetails?.basicInfo)
  const modelInfo = parseJsonField(modelDetails?.modelInfo)
  const mediaInfo = parseJsonField(modelDetails?.mediaInfo)
  const agencyInfo = parseJsonField(modelDetails?.agencyInfo)
  const pricingInfo = parseJsonField(modelDetails?.pricingInfo)  // Extract proper main image URL from mediaInfo and format it
  const mainImageUrl = mediaInfo?.mainImage || ""
  const formattedImageUrl = formatImageUrl(mainImageUrl)
  console.log("Main Image URL (original):", mainImageUrl)
  console.log("Main Image URL (formatted):", formattedImageUrl)
    // Add debugging info to track image URL extraction
  if (mediaInfo && typeof mediaInfo === 'string') {
    console.log("MediaInfo is a string, parsed content:", JSON.parse(mediaInfo))
  } else {
    console.log("MediaInfo direct object:", mediaInfo)
  }
    // Add debugging info for agencyInfo
  console.log("Agency Info (original):", modelDetails?.agencyInfo)
  console.log("Agency Info (parsed):", agencyInfo)
  
  // Add additional debugging for agency specific fields
  if (agencyInfo) {
    console.log("Agency representation status:", agencyInfo.hasAgency)
    console.log("Contract period:", agencyInfo.contractStartDate, "to", agencyInfo.contractEndDate)
    console.log("Visa type:", agencyInfo.visaType)
    console.log("Gov ID:", agencyInfo.govId)
  }
  
  // Get additional media if needed
  const detailedImages = mediaInfo?.detailedImages || []
  const videos = mediaInfo?.videos || []

  // Get formatted name
  const firstName = basicInfo?.firstname || ""
  const lastName = basicInfo?.lastname || ""
  const fullName = `${firstName} ${lastName}`
  return (
    <Document title={`CompCard - ${firstName} ${lastName}`} author="GLUCK Connect">
      <Page size="A4" style={styles.page}>
        {/* Left Column */}
        <View style={styles.leftColumn}>          {/* Profile Image */}          <View style={styles.profileImageContainer}>
            {formattedImageUrl ? (
              // Use React-PDF's Image component with error handling
              <Image 
                src={formattedImageUrl} 
                style={styles.profileImage}
                // React-PDF doesn't support onError, but we've improved URL handling
                cache={false} // Disable caching to avoid CORS issues
              />
            ) : (
              <View
                style={[
                  styles.profileImage,
                  { backgroundColor: "#e5e5e5", justifyContent: "center", alignItems: "center" },
                ]}
              >
                <Text style={{ fontSize: 10, color: "#999999" }}>No image</Text>
              </View>
            )}
          </View>{/* Contact Information */}
          <Text style={styles.sectionTitle}>Contact Information</Text>
          <View style={styles.contactInfo}>
            {basicInfo?.PhoneNumber && (
              <View style={styles.contactItem}>
                <Text style={styles.contactIcon}>TEL:</Text>
                <Text style={styles.contactText}>
                  {safeRender(basicInfo.countryCode || "")} {safeRender(basicInfo.PhoneNumber)}
                </Text>
              </View>
            )}

            {modelDetails?.user?.email && (
              <View style={styles.contactItem}>
                <Text style={styles.contactIcon}>EMAIL:</Text>
                <Text style={styles.contactText}>{safeRender(modelDetails.user.email)}</Text>
              </View>
            )}            {modelDetails?.user?.portfolio && (
              <View style={styles.contactItem}>
                <Text style={styles.contactIcon}>WEB:</Text>
                <Text style={styles.contactText}>{safeRender(modelDetails.user.portfolio)}</Text>
              </View>
            )}
          </View>

          {/* Education Section */}
          <View>
            <Text style={styles.sectionTitle}>Education</Text>
            {education.length > 0 ? (
              education.map((edu: any, idx: number) => (
                <View key={idx} style={styles.educationItem}>
                  <Text style={styles.educationTitle}>{safeRender(edu.degree || "Diploma")}</Text>
                  <Text style={styles.educationSchool}>
                    {safeRender(edu.schoolName)}
                    {edu.schoolLocation && <Text>, {safeRender(edu.schoolLocation)}</Text>}
                  </Text>
                  <Text style={styles.educationDate}>Expected graduation: {safeRender(edu.toYear || "Present")}</Text>
                  {edu.gpa && <Text style={styles.educationDetail}>Current GPA: {safeRender(edu.gpa)}</Text>}
                  {edu.fieldOfStudy && (
                    <Text style={styles.educationDetail}>Relevant coursework: {safeRender(edu.fieldOfStudy)}</Text>
                  )}
                </View>
              ))
            ) : (
              <View style={styles.educationItem}>
                <Text style={styles.educationTitle}>High School Diploma</Text>
                <Text style={styles.educationSchool}>{basicInfo?.location?.city || "Los Angeles"} High School</Text>
                <Text style={styles.educationDate}>Expected graduation: June {new Date().getFullYear() + 1}</Text>
              </View>
            )}
          </View>

          {/* Skills Section */}
          <View>
            <Text style={styles.sectionTitle}>Skills</Text>
            {skills.length > 0 ? (
              skills.map((skill: any, idx: number) => (
                <View key={idx} style={styles.skillItem}>
                  <Text style={styles.skillBullet}>•</Text>
                  <Text style={styles.skillText}>{extractValue(skill)}</Text>
                </View>
              ))
            ) : (
              <>
                <View style={styles.skillItem}>
                  <Text style={styles.skillBullet}>•</Text>
                  <Text style={styles.skillText}>Runway Modeling</Text>
                </View>
                <View style={styles.skillItem}>
                  <Text style={styles.skillBullet}>•</Text>
                  <Text style={styles.skillText}>Editorial Modeling</Text>
                </View>
                <View style={styles.skillItem}>
                  <Text style={styles.skillBullet}>•</Text>
                  <Text style={styles.skillText}>Commercial Print Modeling</Text>
                </View>
                <View style={styles.skillItem}>
                  <Text style={styles.skillBullet}>•</Text>
                  <Text style={styles.skillText}>Communication</Text>
                </View>
                <View style={styles.skillItem}>
                  <Text style={styles.skillBullet}>•</Text>
                  <Text style={styles.skillText}>Adaptability</Text>
                </View>
              </>
            )}
          </View>

          {/* Measurements (Optional) */}
          {modelInfo && (modelInfo.bust || modelInfo.waist || modelInfo.hips || modelInfo.height) && (
            <View>
              <Text style={styles.sectionTitle}>Measurements</Text>
              {modelInfo.height && (
                <View style={styles.skillItem}>
                  <Text style={styles.skillBullet}>•</Text>
                  <Text style={styles.skillText}>Height: {safeRender(modelInfo.height)}</Text>
                </View>
              )}
              {modelInfo.bust && (
                <View style={styles.skillItem}>
                  <Text style={styles.skillBullet}>•</Text>
                  <Text style={styles.skillText}>Bust: {safeRender(modelInfo.bust)}</Text>
                </View>
              )}
              {modelInfo.waist && (
                <View style={styles.skillItem}>
                  <Text style={styles.skillBullet}>•</Text>
                  <Text style={styles.skillText}>Waist: {safeRender(modelInfo.waist)}</Text>
                </View>
              )}
              {modelInfo.hips && (
                <View style={styles.skillItem}>
                  <Text style={styles.skillBullet}>•</Text>
                  <Text style={styles.skillText}>Hips: {safeRender(modelInfo.hips)}</Text>
                </View>
              )}
            </View>
          )}
        </View>

        {/* Right Column */}
        <View style={styles.rightColumn}>
          {/* Header with Name and Title */}
          <View>
            <Text style={styles.modelName}>
              <Text style={styles.firstName}>{firstName} </Text>
              <Text style={styles.lastName}>{lastName}</Text>
            </Text>
            <Text style={styles.modelTitle}>
              {modelInfo?.specialties && modelInfo.specialties.length > 0
                ? `${extractValue(modelInfo.specialties[0])} Model`
                : "Fashion Model"}
            </Text>
          </View>

          {/* Professional Summary */}
          <View>
            <Text style={styles.sectionTitle}>Professional Summary</Text>
            <Text style={styles.summaryText}>
              {safeRender(
                modelDetails?.professionalSummary ||
                  "Aspiring model with a passion for fashion and a strong portfolio of work, seeking opportunities to collaborate with established brands and photographers to further develop skills and gain industry experience.",
              )}
            </Text>
          </View>

          {/* Experience */}
          <View>
            <Text style={styles.sectionTitle}>Experience</Text>
            {workExperience.length > 0 ? (
              workExperience.map((exp: any, idx: number) => (
                <View key={idx} style={styles.experienceItem}>
                  <Text style={styles.experienceDate}>
                    {safeRender(exp.fromDate || exp.year || "June 2023")} - {safeRender(exp.toDate || "Now")}
                  </Text>
                  <Text style={styles.experienceTitle}>{safeRender(exp.title || exp.role || "Fashion Model")}</Text>
                  <Text style={styles.experienceCompany}>
                    {safeRender(exp.company || "Elite Models Agency")} / {safeRender(exp.location || "Los Angeles, CA")}
                  </Text>

                  {/* Description bullets */}
                  {exp.description && exp.description.length > 0 ? (
                    <View>
                      {Array.isArray(exp.description) ? (
                        exp.description.map((desc: any, descIdx: number) => (
                          <View key={descIdx} style={styles.bulletItem}>
                            <Text style={styles.bullet}>•</Text>
                            <Text style={styles.bulletText}>{extractValue(desc)}</Text>
                          </View>
                        ))
                      ) : (
                        <View style={styles.bulletItem}>
                          <Text style={styles.bullet}>•</Text>
                          <Text style={styles.bulletText}>{safeRender(exp.description)}</Text>
                        </View>
                      )}
                    </View>
                  ) : (
                    <View>
                      <View style={styles.bulletItem}>
                        <Text style={styles.bullet}>•</Text>
                        <Text style={styles.bulletText}>
                          Participate in runway shows for local designers, including Maria Rodriguez and others.
                        </Text>
                      </View>
                      <View style={styles.bulletItem}>
                        <Text style={styles.bullet}>•</Text>
                        <Text style={styles.bulletText}>
                          Model for promotional campaigns and photo shoots featured in Teen Vogue and Seventeen
                          magazine.
                        </Text>
                      </View>
                      <View style={styles.bulletItem}>
                        <Text style={styles.bullet}>•</Text>
                        <Text style={styles.bulletText}>
                          Collaborate with stylists and photographers to create high-quality editorial content.
                        </Text>
                      </View>
                    </View>
                  )}
                </View>
              ))
            ) : (
              <View style={styles.experienceItem}>
                <Text style={styles.experienceDate}>June 2023 - Now</Text>
                <Text style={styles.experienceTitle}>Fashion Model</Text>
                <Text style={styles.experienceCompany}>Elite Models Agency / Los Angeles, CA</Text>
                <View style={styles.bulletItem}>
                  <Text style={styles.bullet}>•</Text>
                  <Text style={styles.bulletText}>
                    Participate in runway shows for local designers, including Maria Rodriguez and others.
                  </Text>
                </View>
                <View style={styles.bulletItem}>
                  <Text style={styles.bullet}>•</Text>
                  <Text style={styles.bulletText}>
                    Model for promotional campaigns and photo shoots featured in Teen Vogue and Seventeen magazine.
                  </Text>
                </View>
                <View style={styles.bulletItem}>
                  <Text style={styles.bullet}>•</Text>
                  <Text style={styles.bulletText}>
                    Collaborate with stylists and photographers to create high-quality editorial content.
                  </Text>
                </View>
              </View>
            )}
          </View>          {/* Agency Information */}
          <View>
            <Text style={styles.sectionTitle}>Agency Information</Text>
            {agencyInfo ? (
              <View style={styles.agencyItem}>
                <Text style={styles.agencyName}>{safeRender(agencyInfo.agencyName || "GLUCK Model Agency")}</Text>
                
                {/* Agency Representation Status */}
                <View style={styles.bulletItem}>
                  <Text style={styles.bullet}>•</Text>
                  <Text style={styles.bulletText}>
                    Status: {agencyInfo.hasAgency === true || agencyInfo.hasAgency === "yes" 
                      ? "Currently Represented" 
                      : "Not Currently Represented"}
                  </Text>
                </View>
                
                {/* Contract Information */}
                {(agencyInfo.contractStartDate || agencyInfo.contractEndDate) && (
                  <View style={styles.bulletItem}>
                    <Text style={styles.bullet}>•</Text>
                    <Text style={styles.bulletText}>
                      Contract Period: {safeRender(agencyInfo.contractStartDate)} to {safeRender(agencyInfo.contractEndDate)}
                    </Text>
                  </View>
                )}
                
                {/* Visa Information */}
                {agencyInfo.visaType && (
                  <View style={styles.bulletItem}>
                    <Text style={styles.bullet}>•</Text>
                    <Text style={styles.bulletText}>Visa Type: {safeRender(agencyInfo.visaType)}</Text>
                  </View>
                )}
                
                {/* Government ID Information */}
                {agencyInfo.govId && (
                  <View style={styles.bulletItem}>
                    <Text style={styles.bullet}>•</Text>
                    <Text style={styles.bulletText}>ID: {safeRender(agencyInfo.govId)}</Text>
                  </View>
                )}
                
                {/* Agency Contact Information */}
                {agencyInfo.website && (
                  <View style={styles.bulletItem}>
                    <Text style={styles.bullet}>•</Text>
                    <Text style={styles.bulletText}>Website: {safeRender(agencyInfo.website)}</Text>
                  </View>
                )}
                {agencyInfo.contactPerson && (
                  <View style={styles.bulletItem}>
                    <Text style={styles.bullet}>•</Text>
                    <Text style={styles.bulletText}>Contact: {safeRender(agencyInfo.contactPerson)}</Text>
                  </View>
                )}
                {agencyInfo.contactEmail && (
                  <View style={styles.bulletItem}>
                    <Text style={styles.bullet}>•</Text>
                    <Text style={styles.bulletText}>Email: {safeRender(agencyInfo.contactEmail)}</Text>
                  </View>
                )}
                {agencyInfo.contactPhone && (
                  <View style={styles.bulletItem}>
                    <Text style={styles.bullet}>•</Text>
                    <Text style={styles.bulletText}>Phone: {safeRender(agencyInfo.contactPhone)}</Text>
                  </View>
                )}
                {agencyInfo.address && (
                  <View style={styles.bulletItem}>
                    <Text style={styles.bullet}>•</Text>
                    <Text style={styles.bulletText}>Address: {safeRender(agencyInfo.address)}</Text>
                  </View>
                )}
                <Text style={styles.agencyDetail}>
                  {safeRender(agencyInfo.description || "Professional model representation and management.")}
                </Text>
              </View>
            ) : (
              <View style={styles.agencyItem}>
                <Text style={styles.agencyName}>GLUCK Model Agency</Text>
                <View style={styles.bulletItem}>
                  <Text style={styles.bullet}>•</Text>
                  <Text style={styles.bulletText}>Website: www.gluckagency.com</Text>
                </View>
                <View style={styles.bulletItem}>
                  <Text style={styles.bullet}>•</Text>
                  <Text style={styles.bulletText}>Contact: Talent Manager</Text>
                </View>
                <View style={styles.bulletItem}>
                  <Text style={styles.bullet}>•</Text>
                  <Text style={styles.bulletText}>Email: contact@gluckagency.com</Text>
                </View>
                <Text style={styles.agencyDetail}>
                  Professional model representation and management serving the global fashion industry.
                </Text>
              </View>
            )}
          </View>
        </View>
      </Page>
    </Document>
  )
}

export default ModelCompCard
