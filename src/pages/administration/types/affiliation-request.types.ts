
export interface AffiliationRequest {
  id: string;
  name: string;
  position: string;
  location: string;
  submittedAt: string;
  message?: string;
  avatarColor: string;
  avatarBackground: string;
}

export interface AffiliationRequestsProps {
  requests?: AffiliationRequest[];
  onAccept?: (request: AffiliationRequest) => void;
  onRefuse?: (request: AffiliationRequest) => void;
}
