const BASE = "https://dummyjson.com";

// Fetch a specific batch — limit + skip controlled by caller
export const apiFetchPatients = async ({ limit, skip }) => {
  const res = await fetch(`${BASE}/users?limit=${limit}&skip=${skip}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}: Failed to fetch patients`);
  const json = await res.json();
  return {
    users: json.users.map(mapUser),
    total: json.total,   // total records available on server e.g. 208
    skip: json.skip,
    limit: json.limit,
  };
};

// Feature 3: fetch single user — takeLatest auto-cancels previous
export const apiFetchPatientDetails = async (id, signal) => {
  const res = await fetch(`${BASE}/users/${id}`, { signal });
  if (!res.ok) throw new Error(`HTTP ${res.status}: Patient not found`);
  const u = await res.json();
  return mapUserDetailed(u);
};

// ─── Mappers ──────────────────────────────────────────────────────────────────

const mapUser = (u) => ({
  id: u.id,
  name: `${u.firstName} ${u.lastName}`,
  firstName: u.firstName,
  lastName: u.lastName,
  age: u.age,
  gender: u.gender,
  bloodGroup: u.bloodGroup,
  image: u.image,
  email: u.email,
  phone: u.phone,
  disease: u.company?.department ?? "General",
  doctor: `Dr. ${u.company?.name?.split(" ")[0] ?? "Smith"}`,
  status: ["Admitted", "Outpatient", "Discharged", "Critical"][u.id % 4],
  ward: `Ward ${String.fromCharCode(65 + (u.id % 5))}`,
  address: `${u.address?.city ?? ""}, ${u.address?.state ?? ""}`,
  city: u.address?.city,
  state: u.address?.state,
  country: u.address?.country,
  height: u.height,
  weight: u.weight,
  eyeColor: u.eyeColor,
  hairColor: u.hair?.color,
  university: u.university,
  admittedOn: new Date(Date.now() - u.id * 86400000 * 2).toLocaleDateString(),
  lastVisit: new Date(Date.now() - u.id * 86400000).toLocaleDateString(),
});

const mapUserDetailed = (u) => ({
  ...mapUser(u),
  address: `${u.address?.address ?? ""}, ${u.address?.city ?? ""}, ${u.address?.state ?? ""}`,
  vitals: {
    bp: `${110 + (u.id % 30)}/${70 + (u.id % 15)} mmHg`,
    pulse: `${62 + (u.id % 30)} bpm`,
    temp: `${(36.4 + (u.id % 10) * 0.1).toFixed(1)}°C`,
    spo2: `${94 + (u.id % 5)}%`,
  },
  medications: ["Metformin 500mg", "Lisinopril 10mg", "Atorvastatin 20mg"].slice(
    0, (u.id % 3) + 1
  ),
  notes: `Patient ${u.firstName} from ${u.address?.city ?? "Unknown"} is under regular observation. Next checkup in 48 hours.`,
  company: u.company,
  username: u.username,
  role: u.role,
  macAddress: u.macAddress,
  ip: u.ip,
});