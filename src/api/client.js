// Stubbed API client for the demo repo. No real network calls.

export async function fetchProjects() {
  return [
    { id: 1, name: "Onboarding revamp", budget: 12000 },
    { id: 2, name: "Reporting v2", budget: 34000 },
    { id: 3, name: "Mobile beta", budget: 21000 },
  ];
}
