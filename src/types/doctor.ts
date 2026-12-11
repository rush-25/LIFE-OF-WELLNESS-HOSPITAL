import { RoutePath } from './navigation';

export interface DoctorProfile {
  slug: string;
  name: string;
  designation: string;
  specialty: string;
  department: string;
  serviceRoute: RoutePath;
  qualifications: string;
  registrationNote: string;
  consultationHours: string;
  bio: string;
  focusAreas: string[];
  verificationStatus: string;
}
