export type PlanCode = "FREE" | "STARTER" | "PRO" | "AGENCY";

export type PlanDefinition = {
  code: PlanCode;
  name: string;
  monthlyPriceInr: number;
  trialDays: number;
  limits: {
    maxTeamMembers: number;
    maxLeads: number;
    maxClients: number;
    maxDeals: number;
    automationRules: number;
    whatsappAutomation: boolean;
    aiChatbot: boolean;
  };
};

export const PLANS: Record<PlanCode, PlanDefinition> = {
  FREE: {
    code: "FREE",
    name: "Free",
    monthlyPriceInr: 0,
    trialDays: 0,
    limits: {
      maxTeamMembers: 1,
      maxLeads: 50,
      maxClients: 10,
      maxDeals: 20,
      automationRules: 0,
      whatsappAutomation: false,
      aiChatbot: false
    }
  },
  STARTER: {
    code: "STARTER",
    name: "Starter",
    monthlyPriceInr: 499,
    trialDays: 7,
    limits: {
      maxTeamMembers: 3,
      maxLeads: 1000,
      maxClients: 250,
      maxDeals: 500,
      automationRules: 10,
      whatsappAutomation: true,
      aiChatbot: false
    }
  },
  PRO: {
    code: "PRO",
    name: "Pro",
    monthlyPriceInr: 1499,
    trialDays: 7,
    limits: {
      maxTeamMembers: 10,
      maxLeads: 10000,
      maxClients: 2500,
      maxDeals: 5000,
      automationRules: 50,
      whatsappAutomation: true,
      aiChatbot: true
    }
  },
  AGENCY: {
    code: "AGENCY",
    name: "Agency",
    monthlyPriceInr: 4999,
    trialDays: 7,
    limits: {
      maxTeamMembers: 50,
      maxLeads: 100000,
      maxClients: 25000,
      maxDeals: 50000,
      automationRules: 500,
      whatsappAutomation: true,
      aiChatbot: true
    }
  }
};

