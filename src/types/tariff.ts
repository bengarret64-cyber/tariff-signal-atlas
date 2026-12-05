export type RegionCode = "EU" | "US" | "UK";

export type ImpactLevel = "low" | "medium" | "high";

export type AlertCategory =
  | "Duties"
  | "Quotas"
  | "Sanctions"
  | "Trade remedies"
  | "Classification"
  | "Customs procedures"
  | "Rules of origin";

export type AlertStatus = "draft" | "scheduled" | "published" | "archived";

export type AlertSortOption =
  | "impact-medium-high"
  | "impact-high-medium"
  | "newest"
  | "effective-date";

export interface OfficialSourceLink {
  label: string;
  url: string;
  authority: string;
  isPlaceholder?: boolean;
}

export interface AlertPost {
  id: string;
  slug: string;
  title: string;
  region: RegionCode;
  category: AlertCategory;
  impactLevel: ImpactLevel;
  effectiveDate: string; // YYYY-MM-DD
  publishedAt: string; // ISO date
  summary: string;
  atAGlance: {
    whatChanged: string;
    whoIsAffected: string;
  };
  sections: {
    whatChanged: string[];
    whoIsAffected: string[];
    inPractice: string[];
    whatToDo: string[];
  };
  hsCodes?: string[];
  officialSourceLinks: OfficialSourceLink[];
  coverImage?: string;
  status: AlertStatus;
  isSample?: boolean;
  isLocked?: boolean;
  createdBy: string;
  updatedAt: string;
}

export interface AlertFilters {
  region: RegionCode | "ALL";
  category: AlertCategory | "ALL";
  impact: ImpactLevel | "ALL";
  showLowImpact: boolean;
  dateFrom: string;
  dateTo: string;
  query: string;
  sort: AlertSortOption;
}

export interface UserPreferences {
  id: string;
  email: string;
  role: "user" | "admin";
  plan: "trial" | "solo" | "team" | "business" | "expired";
  trialEndsAt: string;
  regionPreferences: RegionCode[];
  categoryPreferences: AlertCategory[];
  emailFrequency: "twice-daily" | "weekly";
  savedSort: AlertSortOption;
}