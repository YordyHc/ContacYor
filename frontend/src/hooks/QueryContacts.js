import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  activateContact,
  createContact,
  deactivateContact,
  deleteContactPermanently,
  getContactById,
  getContacts,
  getContactTypes,
  updateContact,
  uploadContactPhoto,
} from "../services/ServicesContact";

export const contactKeys = {
  all: ["contacts"],
  lists: () => [...contactKeys.all, "list"],
  list: (params) => [...contactKeys.lists(), params],
  details: () => [...contactKeys.all, "detail"],
  detail: (contactId) => [...contactKeys.details(), contactId],
  types: () => [...contactKeys.all, "types"],
};

function updateContactCache(queryClient, contactId, contact) {
  queryClient.setQueryData(contactKeys.detail(contactId), contact);
  return queryClient.invalidateQueries({ queryKey: contactKeys.lists() });
}

export function useContacts(params = {}) {
  return useQuery({
    queryKey: contactKeys.list(params),
    queryFn: () => getContacts(params),
  });
}

export function useContactTypes({ enabled = true } = {}) {
  return useQuery({
    queryKey: contactKeys.types(),
    queryFn: getContactTypes,
    enabled,
  });
}

export function useContact(contactId) {
  return useQuery({
    queryKey: contactKeys.detail(contactId),
    queryFn: () => getContactById(contactId),
    enabled: Boolean(contactId),
  });
}

export function useCreateContact() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createContact,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: contactKeys.lists() }),
  });
}

export function useUpdateContact() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ contactId, contactData }) =>
      updateContact(contactId, contactData),
    onSuccess: (contact, variables) =>
      updateContactCache(queryClient, variables.contactId, contact),
  });
}

export function useUploadContactPhoto() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ contactId, photo }) => uploadContactPhoto(contactId, photo),
    onSuccess: (_, variables) =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: contactKeys.lists() }),
        queryClient.invalidateQueries({
          queryKey: contactKeys.detail(variables.contactId),
        }),
      ]),
  });
}

export function useActivateContact() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: activateContact,
    onSuccess: (contact, contactId) =>
      updateContactCache(queryClient, contactId, contact),
  });
}

export function useDeactivateContact() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deactivateContact,
    onSuccess: (contact, contactId) =>
      updateContactCache(queryClient, contactId, contact),
  });
}

export function useDeleteContactPermanently() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteContactPermanently,
    onSuccess: (_, contactId) => {
      queryClient.removeQueries({
        queryKey: contactKeys.detail(contactId),
        exact: true,
      });

      return queryClient.invalidateQueries({ queryKey: contactKeys.lists() });
    },
  });
}
