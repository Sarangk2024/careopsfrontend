export interface UserCreate {
    name: string;
    email: string;
    password: string;
}

export interface WorkspaceCreate {
    business_name: string;
}

export interface Workspace {
    id: string;
    business_name: string;
    is_active: boolean;
}

export interface User {
    id: string;
    name: string;
    email: string;
    role: string;
    workspace_id?: string;
}

export interface DashboardStats {
    bookings_today: number;
    bookings_upcoming: number;
    messages_new: number;
    forms_pending: number;
}

export interface Contact {
    id: string;
    name: string;
    email: string;
    phone?: string | null;
}

export interface ContactCreateAuthenticated {
    name: string;
    email: string;
    phone?: string | null;
}

export interface BookingType {
    id: string;
    name: string;
    duration_minutes: number;
    location?: string | null;
    active: boolean;
}

export interface BookingTypeCreate {
    name: string;
    duration_minutes: number;
    location?: string | null;
    active?: boolean;
}

export interface BookingCreateAuthenticated {
    booking_type_id: string;
    contact_id: string;
    start_time: string;
    end_time: string;
}

export interface ConversationCreate {
    contact_id: string;
    initial_message: string;
}

export interface AlertCreate {
    type: string;
    message: string;
    link_path?: string;
}

export interface Booking {
  id: string;
  contact_id: string;
  booking_type_id: string;
  start_time: string;
  end_time: string;
  status: string;
}

export interface BookingStatusUpdate {
    status: string;
}

// New interface for Public Booking Creation
export interface PublicBookingCreate {
    workspace_id: string;
    booking_type_id: string;
    contact_name: string;
    contact_email: string;
    start_time: string;
    end_time: string;
}


export interface Form {
    id: string;
    name: string;
    linked_booking_type_id?: string;
}

export interface FormCreate {
    name: string;
    linked_booking_type_id?: string;
}

export interface FormSubmission {
    id: string;
    form_id: string;
    booking_id: string;
    status: string;
}

export interface InventoryItem {
    id: string;
    name: string;
    quantity: number;
    low_threshold?: number;
}

export interface InventoryItemCreate {
    name: string;
    quantity: number;
    low_threshold?: number;
}

export interface Conversation {
    id: string;
    contact_id: string;
    last_message_at: Date;
    automation_paused: boolean;
}

export interface Message {
    id: string;
    sender_type: string;
    channel: string;
    content: string;
    timestamp: Date;
}

export interface Alert {
    id: string;
    type: string;
    message: string;
    link_path?: string;
    resolved: boolean;
    created_at: Date;
}
