// MBTI personality types and their characteristics
export const mbtiTypes = {
  INTJ: {
    name: "Architect",
    description: "Strategic, independent, and analytical thinkers who excel at long-term planning.",
    traits: {
      strategic: 95,
      analytical: 90,
      independent: 88,
      decisive: 85,
      perfectionist: 82
    },
    playstyle: "Tactical, methodical, prefers strategic positioning",
    preferredWeapons: ["AWP", "Scout", "Deagle"],
    skinPreferences: {
      colors: ["Blue", "Silver", "Black"],
      style: "Minimalist, futuristic, high-tech",
      rarity: "Legendary"
    },
    compatibility: ["ENTP", "ENFP", "INTP"]
  },
  ENTP: {
    name: "Debater",
    description: "Innovative, energetic, and adaptable problem-solvers who thrive on intellectual challenges.",
    traits: {
      innovative: 92,
      energetic: 89,
      adaptable: 87,
      creative: 85,
      spontaneous: 82
    },
    playstyle: "Aggressive, unpredictable, loves clutch situations",
    preferredWeapons: ["AK-47", "M4A4", "P250"],
    skinPreferences: {
      colors: ["Orange", "Red", "Yellow"],
      style: "Flashy, animated, eye-catching",
      rarity: "Mythical"
    },
    compatibility: ["INTJ", "INFJ", "ENTJ"]
  },
  INFJ: {
    name: "Advocate",
    description: "Insightful, creative, and determined individuals who are driven by their values.",
    traits: {
      insightful: 93,
      creative: 88,
      determined: 86,
      empathetic: 85,
      intuitive: 83
    },
    playstyle: "Supportive, team-oriented, excellent at reading opponents",
    preferredWeapons: ["AUG", "SG 553", "MP9"],
    skinPreferences: {
      colors: ["Purple", "Green", "Teal"],
      style: "Mystical, elegant, meaningful",
      rarity: "Ancient"
    },
    compatibility: ["ENTP", "ENFP", "INFP"]
  },
  ENFP: {
    name: "Campaigner",
    description: "Enthusiastic, creative, and sociable individuals who see life as full of possibilities.",
    traits: {
      enthusiastic: 94,
      creative: 91,
      sociable: 88,
      spontaneous: 85,
      optimistic: 83
    },
    playstyle: "Aggressive, flashy, loves making plays",
    preferredWeapons: ["AK-47", "Galil", "Tec-9"],
    skinPreferences: {
      colors: ["Pink", "Cyan", "Rainbow"],
      style: "Colorful, playful, vibrant",
      rarity: "Mythical"
    },
    compatibility: ["INTJ", "INFJ", "ENFP"]
  },
  INTP: {
    name: "Thinker",
    description: "Logical, curious, and independent thinkers who love exploring theoretical concepts.",
    traits: {
      logical: 94,
      curious: 90,
      independent: 87,
      analytical: 85,
      objective: 82
    },
    playstyle: "Calculated, precise, methodical",
    preferredWeapons: ["AWP", "Scout", "USP-S"],
    skinPreferences: {
      colors: ["Gray", "Blue", "White"],
      style: "Clean, geometric, scientific",
      rarity: "Legendary"
    },
    compatibility: ["ENTJ", "ESTJ", "INTJ"]
  },
  ENTJ: {
    name: "Commander",
    description: "Bold, imaginative, and strong-willed leaders who are always finding a way forward.",
    traits: {
      bold: 93,
      imaginative: 87,
      strongWilled: 90,
      confident: 88,
      decisive: 85
    },
    playstyle: "Leadership role, strategic, clutch player",
    preferredWeapons: ["AK-47", "M4A4", "Deagle"],
    skinPreferences: {
      colors: ["Gold", "Black", "Red"],
      style: "Regal, powerful, commanding",
      rarity: "Ancient"
    },
    compatibility: ["INTP", "ISTP", "ENTP"]
  },
  ISFP: {
    name: "Adventurer",
    description: "Flexible, charming, and sensitive artists who are always ready to explore new possibilities.",
    traits: {
      flexible: 89,
      charming: 85,
      sensitive: 87,
      artistic: 90,
      adaptable: 83
    },
    playstyle: "Versatile, adaptive, creative positioning",
    preferredWeapons: ["MP9", "UMP-45", "MAC-10"],
    skinPreferences: {
      colors: ["Pastels", "Earth tones", "Artistic"],
      style: "Artistic, unique, expressive",
      rarity: "Rare"
    },
    compatibility: ["ESFJ", "ESTJ", "ISFJ"]
  },
  ESTP: {
    name: "Entrepreneur",
    description: "Smart, energetic, and perceptive people who truly enjoy living on the edge.",
    traits: {
      smart: 86,
      energetic: 91,
      perceptive: 88,
      practical: 85,
      spontaneous: 89
    },
    playstyle: "Aggressive, entry fragger, high risk/high reward",
    preferredWeapons: ["AK-47", "Galil", "Glock-18"],
    skinPreferences: {
      colors: ["Bright colors", "Neon", "Bold patterns"],
      style: "Flashy, attention-grabbing, dynamic",
      rarity: "Mythical"
    },
    compatibility: ["ISFJ", "ISTJ", "ESFP"]
  }
};

// Function to determine MBTI type based on skin personality traits
export const determineMBTI = (personality) => {
  const { aggressive, precise, flashy, mysterious } = personality;
  
  // Simple scoring system based on trait combinations
  if (precise > 85 && mysterious > 80) return "INTJ"; // Strategic and analytical
  if (flashy > 85 && aggressive > 75) return "ENTP"; // Innovative and energetic
  if (mysterious > 85 && precise > 70) return "INFJ"; // Insightful and creative
  if (flashy > 80 && aggressive > 70) return "ENFP"; // Enthusiastic and creative
  if (precise > 90 && aggressive < 60) return "INTP"; // Logical and analytical
  if (aggressive > 80 && precise > 75) return "ENTJ"; // Bold and decisive
  if (precise > 70 && flashy < 70) return "ISFP"; // Flexible and artistic
  if (aggressive > 85 && flashy > 80) return "ESTP"; // Energetic and practical
  
  // Default fallback
  return "INTJ";
};

// Function to get compatibility score between two MBTI types
export const getCompatibilityScore = (type1, type2) => {
  const type1Data = mbtiTypes[type1];
  if (!type1Data || !type1Data.compatibility) return 0;
  
  return type1Data.compatibility.includes(type2) ? 85 : Math.floor(Math.random() * 40) + 30;
};

// Function to get recommended skins based on MBTI type
export const getRecommendedSkins = (mbtiType, availableSkins) => {
  const typeData = mbtiTypes[mbtiType];
  if (!typeData) return availableSkins.slice(0, 3);
  
  return availableSkins.filter(skin => {
    const skinRarity = skin.rarity.toLowerCase();
    const preferredRarity = typeData.skinPreferences.rarity.toLowerCase();
    
    // Check rarity preference
    if (preferredRarity === "legendary" && skinRarity === "legendary") return true;
    if (preferredRarity === "mythical" && skinRarity === "mythical") return true;
    if (preferredRarity === "ancient" && skinRarity === "ancient") return true;
    
    // Check personality match
    const skinMBTI = determineMBTI(skin.uniqueFeatures.personality);
    return skinMBTI === mbtiType;
  }).slice(0, 3);
};
