export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      alert_assignments: {
        Row: {
          alert_id: string
          assigned_by: string
          assigned_to: string
          due_date: string | null
          id: string
          status: string
          subscription_id: string
        }
        ComputedFields: never
        Insert: {
          alert_id: string
          assigned_by: string
          assigned_to: string
          due_date?: string | null
          id?: string
          status?: string
          subscription_id: string
        }
        Update: {
          alert_id?: string
          assigned_by?: string
          assigned_to?: string
          due_date?: string | null
          id?: string
          status?: string
          subscription_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "alert_assignments_alert_id_fkey"
            columns: ["alert_id"]
            isOneToOne: false
            referencedRelation: "alerts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "alert_assignments_assigned_by_fkey"
            columns: ["assigned_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "alert_assignments_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "alert_assignments_subscription_id_fkey"
            columns: ["subscription_id"]
            isOneToOne: false
            referencedRelation: "subscriptions"
            referencedColumns: ["id"]
          },
        ]
      }
      alert_checklist_progress: {
        Row: {
          alert_id: string
          completed_steps: number[]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          alert_id: string
          completed_steps?: number[]
          user_id: string
        }
        Update: {
          alert_id?: string
          completed_steps?: number[]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "alert_checklist_progress_alert_id_fkey"
            columns: ["alert_id"]
            isOneToOne: false
            referencedRelation: "alerts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "alert_checklist_progress_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      alert_revisions: {
        Row: {
          alert_id: string
          created_at: string
          edited_by: string | null
          id: string
          snapshot: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          alert_id: string
          created_at?: string
          edited_by?: string | null
          id?: string
          snapshot: NonNullable<Json>
        }
        Update: {
          alert_id?: string
          created_at?: string
          edited_by?: string | null
          id?: string
          snapshot?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "alert_revisions_alert_id_fkey"
            columns: ["alert_id"]
            isOneToOne: false
            referencedRelation: "alerts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "alert_revisions_edited_by_fkey"
            columns: ["edited_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      alerts: {
        Row: {
          action_checklist: NonNullable<Json>
          at_a_glance: NonNullable<Json>
          author_id: string | null
          body_markdown: string
          category: string
          change_note: string
          commodities: string[]
          cost_impact_note: string
          countries_of_origin: string[]
          cover_image: string | null
          created_at: string
          editorial_sections: NonNullable<Json>
          effective_date: string
          hs_codes: string[]
          id: string
          impact_level: string
          is_sample: boolean
          is_urgent: boolean
          last_reviewed_at: string | null
          official_source_name: string
          official_source_url: string
          official_sources: NonNullable<Json>
          published_at: string | null
          region: string
          slug: string
          status: string
          summary: string
          title: string
          updated_at: string
          version: number
        }
        ComputedFields: never
        Insert: {
          action_checklist?: NonNullable<Json>
          at_a_glance?: NonNullable<Json>
          author_id?: string | null
          body_markdown?: string
          category: string
          change_note?: string
          commodities?: string[]
          cost_impact_note?: string
          countries_of_origin?: string[]
          cover_image?: string | null
          created_at?: string
          editorial_sections?: NonNullable<Json>
          effective_date: string
          hs_codes?: string[]
          id?: string
          impact_level: string
          is_sample?: boolean
          is_urgent?: boolean
          last_reviewed_at?: string | null
          official_source_name?: string
          official_source_url?: string
          official_sources?: NonNullable<Json>
          published_at?: string | null
          region: string
          slug: string
          status?: string
          summary?: string
          title: string
          updated_at?: string
          version?: number
        }
        Update: {
          action_checklist?: NonNullable<Json>
          at_a_glance?: NonNullable<Json>
          author_id?: string | null
          body_markdown?: string
          category?: string
          change_note?: string
          commodities?: string[]
          cost_impact_note?: string
          countries_of_origin?: string[]
          cover_image?: string | null
          created_at?: string
          editorial_sections?: NonNullable<Json>
          effective_date?: string
          hs_codes?: string[]
          id?: string
          impact_level?: string
          is_sample?: boolean
          is_urgent?: boolean
          last_reviewed_at?: string | null
          official_source_name?: string
          official_source_url?: string
          official_sources?: NonNullable<Json>
          published_at?: string | null
          region?: string
          slug?: string
          status?: string
          summary?: string
          title?: string
          updated_at?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "alerts_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      api_keys: {
        Row: {
          id: string
          key_hash: string
          last_used_at: string | null
          subscription_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          key_hash: string
          last_used_at?: string | null
          subscription_id: string
        }
        Update: {
          id?: string
          key_hash?: string
          last_used_at?: string | null
          subscription_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "api_keys_subscription_id_fkey"
            columns: ["subscription_id"]
            isOneToOne: false
            referencedRelation: "subscriptions"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_log: {
        Row: {
          action: string
          actor_id: string | null
          created_at: string
          entity: string
          entity_id: string | null
          id: string
          metadata: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          created_at?: string
          entity: string
          entity_id?: string | null
          id?: string
          metadata?: NonNullable<Json>
        }
        Update: {
          action?: string
          actor_id?: string | null
          created_at?: string
          entity?: string
          entity_id?: string | null
          id?: string
          metadata?: NonNullable<Json>
        }
        Relationships: []
      }
      consent_records: {
        Row: {
          accepted_at: string
          context: string
          document: string
          document_version: string
          email: string | null
          id: string
          ip_address: unknown
          plan_id: string | null
          user_agent: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string
          context: string
          document: string
          document_version: string
          email?: string | null
          id?: string
          ip_address?: unknown
          plan_id?: string | null
          user_agent?: string
          user_id?: string | null
        }
        Update: {
          accepted_at?: string
          context?: string
          document?: string
          document_version?: string
          email?: string | null
          id?: string
          ip_address?: unknown
          plan_id?: string | null
          user_agent?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "consent_records_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "plans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "consent_records_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      contact_messages: {
        Row: {
          created_at: string
          email: string
          id: string
          message: string
          name: string
          priority: boolean
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          message: string
          name: string
          priority?: boolean
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          message?: string
          name?: string
          priority?: boolean
        }
        Relationships: []
      }
      cookie_consents: {
        Row: {
          accepted_at: string
          analytics: boolean
          essential: boolean
          id: string
          marketing: boolean
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string
          analytics?: boolean
          essential?: boolean
          id?: string
          marketing?: boolean
          user_id?: string | null
        }
        Update: {
          accepted_at?: string
          analytics?: boolean
          essential?: boolean
          id?: string
          marketing?: boolean
          user_id?: string | null
        }
        Relationships: []
      }
      email_preferences: {
        Row: {
          digest_day: number
          digest_hour: number
          marketing_opt_in: boolean
          quiet_week_email: boolean
          regions: string[]
          timezone: string
          urgent_alerts: boolean
          user_id: string
          weekly_digest: boolean
        }
        ComputedFields: never
        Insert: {
          digest_day?: number
          digest_hour?: number
          marketing_opt_in?: boolean
          quiet_week_email?: boolean
          regions?: string[]
          timezone?: string
          urgent_alerts?: boolean
          user_id: string
          weekly_digest?: boolean
        }
        Update: {
          digest_day?: number
          digest_hour?: number
          marketing_opt_in?: boolean
          quiet_week_email?: boolean
          regions?: string[]
          timezone?: string
          urgent_alerts?: boolean
          user_id?: string
          weekly_digest?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "email_preferences_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      legal_documents: {
        Row: {
          content_markdown: string
          document: string
          effective_at: string
          id: string
          is_current: boolean
          version: string
        }
        ComputedFields: never
        Insert: {
          content_markdown?: string
          document: string
          effective_at?: string
          id?: string
          is_current?: boolean
          version: string
        }
        Update: {
          content_markdown?: string
          document?: string
          effective_at?: string
          id?: string
          is_current?: boolean
          version?: string
        }
        Relationships: []
      }
      plans: {
        Row: {
          features: NonNullable<Json>
          id: string
          monthly_price_cents: number
          name: string
          seats: number
          stripe_price_id_monthly: string | null
          stripe_price_id_yearly: string | null
          yearly_price_cents: number
        }
        ComputedFields: never
        Insert: {
          features?: NonNullable<Json>
          id: string
          monthly_price_cents: number
          name: string
          seats: number
          stripe_price_id_monthly?: string | null
          stripe_price_id_yearly?: string | null
          yearly_price_cents: number
        }
        Update: {
          features?: NonNullable<Json>
          id?: string
          monthly_price_cents?: number
          name?: string
          seats?: number
          stripe_price_id_monthly?: string | null
          stripe_price_id_yearly?: string | null
          yearly_price_cents?: number
        }
        Relationships: []
      }
      profiles: {
        Row: {
          company: string
          country: string
          created_at: string
          email: string
          full_name: string
          id: string
        }
        ComputedFields: never
        Insert: {
          company?: string
          country?: string
          created_at?: string
          email: string
          full_name?: string
          id: string
        }
        Update: {
          company?: string
          country?: string
          created_at?: string
          email?: string
          full_name?: string
          id?: string
        }
        Relationships: []
      }
      saved_alerts: {
        Row: {
          alert_id: string
          created_at: string
          note: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          alert_id: string
          created_at?: string
          note?: string
          user_id: string
        }
        Update: {
          alert_id?: string
          created_at?: string
          note?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "saved_alerts_alert_id_fkey"
            columns: ["alert_id"]
            isOneToOne: false
            referencedRelation: "alerts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "saved_alerts_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      stripe_events: {
        Row: {
          event_type: string
          id: string
          processed_at: string
        }
        ComputedFields: never
        Insert: {
          event_type: string
          id: string
          processed_at?: string
        }
        Update: {
          event_type?: string
          id?: string
          processed_at?: string
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          billing_interval: string
          cancel_at_period_end: boolean
          created_at: string
          current_period_end: string | null
          id: string
          payment_failed_at: string | null
          plan_id: string
          status: string
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          trial_ends_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          billing_interval: string
          cancel_at_period_end?: boolean
          created_at?: string
          current_period_end?: string | null
          id?: string
          payment_failed_at?: string | null
          plan_id: string
          status: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          trial_ends_at?: string | null
          user_id: string
        }
        Update: {
          billing_interval?: string
          cancel_at_period_end?: boolean
          created_at?: string
          current_period_end?: string | null
          id?: string
          payment_failed_at?: string | null
          plan_id?: string
          status?: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          trial_ends_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "subscriptions_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "plans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "subscriptions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      team_audit_log: {
        Row: {
          action: string
          actor_id: string | null
          created_at: string
          id: string
          metadata: NonNullable<Json>
          target_email_or_user: string | null
          team_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          target_email_or_user?: string | null
          team_id: string
        }
        Update: {
          action?: string
          actor_id?: string | null
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          target_email_or_user?: string | null
          team_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_audit_log_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      team_invites: {
        Row: {
          allowed_domains: string[]
          created_at: string
          created_by: string
          email: string | null
          expires_at: string
          id: string
          join_code: string | null
          max_uses: number
          require_owner_approval: boolean
          revoked_at: string | null
          status: string
          team_id: string
          token_hash: string
          type: string
          use_count: number
        }
        ComputedFields: never
        Insert: {
          allowed_domains?: string[]
          created_at?: string
          created_by: string
          email?: string | null
          expires_at: string
          id?: string
          join_code?: string | null
          max_uses?: number
          require_owner_approval?: boolean
          revoked_at?: string | null
          status?: string
          team_id: string
          token_hash: string
          type: string
          use_count?: number
        }
        Update: {
          allowed_domains?: string[]
          created_at?: string
          created_by?: string
          email?: string | null
          expires_at?: string
          id?: string
          join_code?: string | null
          max_uses?: number
          require_owner_approval?: boolean
          revoked_at?: string | null
          status?: string
          team_id?: string
          token_hash?: string
          type?: string
          use_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "team_invites_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "team_invites_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      team_members: {
        Row: {
          accepted_at: string | null
          email: string
          id: string
          invited_at: string
          invited_by: string | null
          last_active_at: string | null
          removed_at: string | null
          removed_by: string | null
          role: string
          status: string
          team_id: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          email: string
          id?: string
          invited_at?: string
          invited_by?: string | null
          last_active_at?: string | null
          removed_at?: string | null
          removed_by?: string | null
          role: string
          status: string
          team_id: string
          user_id?: string | null
        }
        Update: {
          accepted_at?: string | null
          email?: string
          id?: string
          invited_at?: string
          invited_by?: string | null
          last_active_at?: string | null
          removed_at?: string | null
          removed_by?: string | null
          role?: string
          status?: string
          team_id?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "team_members_invited_by_fkey"
            columns: ["invited_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "team_members_removed_by_fkey"
            columns: ["removed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "team_members_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "team_members_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      teams: {
        Row: {
          created_at: string
          id: string
          name: string
          owner_id: string
          subscription_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          owner_id: string
          subscription_id: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          owner_id?: string
          subscription_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "teams_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "teams_subscription_id_fkey"
            columns: ["subscription_id"]
            isOneToOne: true
            referencedRelation: "subscriptions"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      watchlist_alert_matches: {
        Row: {
          alert_id: string
          watchlist_id: string
        }
        ComputedFields: never
        Insert: {
          alert_id: string
          watchlist_id: string
        }
        Update: {
          alert_id?: string
          watchlist_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "watchlist_alert_matches_alert_id_fkey"
            columns: ["alert_id"]
            isOneToOne: false
            referencedRelation: "alerts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "watchlist_alert_matches_watchlist_id_fkey"
            columns: ["watchlist_id"]
            isOneToOne: false
            referencedRelation: "watchlists"
            referencedColumns: ["id"]
          },
        ]
      }
      watchlists: {
        Row: {
          categories: string[]
          countries_of_origin: string[]
          hs_prefixes: string[]
          id: string
          keywords: string[]
          min_impact: string
          name: string
          regions: string[]
          subscription_id: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          categories?: string[]
          countries_of_origin?: string[]
          hs_prefixes?: string[]
          id?: string
          keywords?: string[]
          min_impact?: string
          name: string
          regions?: string[]
          subscription_id?: string | null
          user_id?: string | null
        }
        Update: {
          categories?: string[]
          countries_of_origin?: string[]
          hs_prefixes?: string[]
          id?: string
          keywords?: string[]
          min_impact?: string
          name?: string
          regions?: string[]
          subscription_id?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "watchlists_subscription_id_fkey"
            columns: ["subscription_id"]
            isOneToOne: false
            referencedRelation: "subscriptions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "watchlists_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      webhook_deliveries: {
        Row: {
          alert_id: string | null
          attempt: number
          delivered_at: string | null
          endpoint_id: string
          id: string
          status_code: number | null
        }
        ComputedFields: never
        Insert: {
          alert_id?: string | null
          attempt?: number
          delivered_at?: string | null
          endpoint_id: string
          id?: string
          status_code?: number | null
        }
        Update: {
          alert_id?: string | null
          attempt?: number
          delivered_at?: string | null
          endpoint_id?: string
          id?: string
          status_code?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "webhook_deliveries_alert_id_fkey"
            columns: ["alert_id"]
            isOneToOne: false
            referencedRelation: "alerts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "webhook_deliveries_endpoint_id_fkey"
            columns: ["endpoint_id"]
            isOneToOne: false
            referencedRelation: "webhook_endpoints"
            referencedColumns: ["id"]
          },
        ]
      }
      webhook_endpoints: {
        Row: {
          events: string[]
          id: string
          is_active: boolean
          secret: string
          subscription_id: string
          url: string
        }
        ComputedFields: never
        Insert: {
          events?: string[]
          id?: string
          is_active?: boolean
          secret: string
          subscription_id: string
          url: string
        }
        Update: {
          events?: string[]
          id?: string
          is_active?: boolean
          secret?: string
          subscription_id?: string
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "webhook_endpoints_subscription_id_fkey"
            columns: ["subscription_id"]
            isOneToOne: false
            referencedRelation: "subscriptions"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_paid_access: { Args: Record<PropertyKey, never>; Returns: boolean }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      has_team_owner: {
        Args: { _team_id: string; _user_id: string }
        Returns: boolean
      }
      is_editorial_staff: { Args: Record<PropertyKey, never>; Returns: boolean }
      public_alert_previews: {
        Args: { _limit?: number; _offset?: number; _slug?: string }
        Returns: Json[]
      }
      user_team_ids: { Args: Record<PropertyKey, never>; Returns: string[] }
    }
    Enums: {
      app_role: "admin" | "editor" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "editor", "user"],
    },
  },
} as const
