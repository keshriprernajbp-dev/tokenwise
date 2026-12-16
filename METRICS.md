# Product Metrics

## 1. North Star Metric

**Weekly Workload Analyses Completed**

This metric measures the number of unique workload analyses successfully completed by users each week.

It is more meaningful than page views or daily active users because it represents the main value TokenWise aims to provide: helping users understand their LLM spending and evaluate possible optimizations.

An analysis counts when a user has entered or approved workload information and successfully viewed the resulting cost estimates and recommendations.

## 2. Input Metrics

Three supporting metrics will help explain changes in the North Star Metric.

### Workload Activation Rate

The percentage of visitors who successfully add at least one workload.

This indicates whether the onboarding experience makes it easy for users to get started.

### Analysis Completion Rate

The percentage of users who add a workload and successfully reach the results section.

This helps identify problems in the cost calculation or recommendation flow.

### Recommendation Engagement Rate

The percentage of users who interact with at least one recommended alternative.

This provides an indication of whether the recommendations are relevant and understandable.

## 3. Instrumentation Plan

The current prototype stores workload records in Supabase and supports workload creation, editing, deletion, and cost analysis.

Dedicated product analytics instrumentation has not yet been implemented. The proposed events are:

- `workload_created`
- `workload_updated`
- `workload_deleted`
- `ai_parse_completed`
- `analysis_completed`
- `recommendation_viewed`
- `recommendation_selected`

Events should use anonymous user identifiers where possible and avoid collecting confidential workload descriptions or API credentials.

A future analytics integration could record event timestamps, workload counts, and completion status. The implementation should respect user privacy and applicable data protection requirements.

## 4. Initial Targets

The following are proposed early-stage targets, not measured results:

- At least 30% of relevant visitors add a workload.
- At least 70% of users who add a workload complete an analysis.
- At least 25% of users viewing recommendations interact with one.

These targets will be reviewed after collecting sufficient real usage data.

## 5. Direction-Change Threshold

If fewer than 20% of relevant visitors complete a workload analysis after the first 100 qualified visitors, the priority will shift from adding features to improving onboarding and reducing friction.

If users regularly complete analyses but rarely engage with recommendations, the product will focus on recommendation relevance, pricing transparency, and quality-tier explanations.

The goal is to improve the usefulness of completed analyses rather than optimize traffic or DAU in isolation.