const analyzeTicket = async (subject, description) => {

  let category = "General Inquiry";
  let priority = "Medium";

  const text = (subject + " " + description).toLowerCase();

  // Royalty
  if (text.includes("royalty")) {
    category = "Royalty Issue";
    priority = "High";
  }

  // Delay
  else if (text.includes("delay")) {
    category = "Publication Delay";
    priority = "High";
  }

  // Metadata
  else if (
    text.includes("title") ||
    text.includes("isbn")
  ) {
    category = "Metadata Correction";
    priority = "Medium";
  }

  // Marketing
  else if (
    text.includes("marketing") ||
    text.includes("promotion")
  ) {
    category = "Marketing Support";
    priority = "Low";
  }

  return {
    category,
    priority,

    draftResponse:
      `Dear Author,

Thank you for contacting BookLeaf support.

Your issue has been categorized as "${category}" and marked with "${priority}" priority.

Our support team will review your request shortly.

Regards,
BookLeaf Support Team`,
  };
};

module.exports = analyzeTicket;