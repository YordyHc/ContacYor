import {
  deleteRequest,
  getRequest,
  patchRequest,
  postRequest,
} from "./ApiServicios";

export function getContacts(params = {}) {
  return getRequest("contacts", { params });
}

export function getContactTypes() {
  return getRequest("contact-types");
}

export function getContactById(contactId) {
  return getRequest(`contacts/${contactId}`);
}

export function createContact(contactData) {
  return postRequest("contacts", contactData);
}

export function updateContact(contactId, contactData) {
  return patchRequest(`contacts/${contactId}`, contactData);
}

export function activateContact(contactId) {
  return patchRequest(`contacts/${contactId}/activate`);
}

export function deactivateContact(contactId) {
  return deleteRequest(`contacts/${contactId}`);
}

export function deleteContactPermanently(contactId) {
  return deleteRequest(`contacts/${contactId}/permanent`);
}