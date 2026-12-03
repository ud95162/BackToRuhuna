import "server-only";

/**
 * Members directory data.
 *
 * SAMPLE DATA: all names and details are placeholders. Replace getMembers()
 * with a call to the members API. Only list people who have consented to appear
 * in the public directory.
 */

export type Member = {
  id: string;
  name: string;
  batch: number; // graduating year
  department: string;
  role: string; // current profession
  organisation?: string;
  location: string;
};

const sample: Member[] = [
  { id: "1", name: "Nadeesha Perera", batch: 2009, department: "Chemistry", role: "Research Scientist", organisation: "Industrial Technology Institute", location: "Colombo" },
  { id: "2", name: "Kasun Fernando", batch: 2012, department: "Computer Science", role: "Software Engineer", organisation: "Tech company", location: "Colombo" },
  { id: "3", name: "Ishara Wickramasinghe", batch: 2005, department: "Zoology", role: "Senior Lecturer", organisation: "University of Ruhuna", location: "Matara" },
  { id: "4", name: "Dinesh Jayawardena", batch: 2015, department: "Physics", role: "Data Analyst", location: "Galle" },
  { id: "5", name: "Tharushi Gunasekara", batch: 2018, department: "Botany", role: "Conservation Officer", organisation: "Environmental agency", location: "Kandy" },
  { id: "6", name: "Chamara Silva", batch: 2009, department: "Mathematics", role: "Actuarial Analyst", location: "Melbourne, Australia" },
  { id: "7", name: "Sanduni Rajapaksha", batch: 2012, department: "Chemistry", role: "Quality Manager", organisation: "Manufacturing company", location: "Colombo" },
  { id: "8", name: "Lahiru Bandara", batch: 2020, department: "Computer Science", role: "Junior Developer", location: "Matara" },
  { id: "9", name: "Madhavi Senanayake", batch: 2005, department: "Botany", role: "Plant Scientist", organisation: "Research institute", location: "London, United Kingdom" },
];

export async function getMembers(): Promise<Member[]> {
  return sample;
}
