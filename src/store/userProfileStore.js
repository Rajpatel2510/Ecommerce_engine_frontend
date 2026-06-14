import { create } from "zustand";

export const useUserProfileStore = create((set) => ({
  profile: {
    name: "Rhea Sharma",
    email: "rhea@example.com",
    phone: "+91 98765 43210"
  },
  addresses: [
    {
      id: "addr-1",
      name: "Home",
      line: "42, Indiranagar, Bengaluru",
      city: "Bengaluru",
      pincode: "560038",
      default: true
    }
  ],
  updateProfile: (payload) =>
    set((state) => ({
      profile: {
        ...state.profile,
        ...payload
      }
    })),
  addAddress: (payload) =>
    set((state) => ({
      addresses: [{ id: `addr-${Date.now()}`, ...payload }, ...state.addresses]
    })),
  removeAddress: (id) =>
    set((state) => ({
      addresses: state.addresses.filter((address) => address.id !== id)
    }))
}));
