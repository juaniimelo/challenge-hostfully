"use client";

import React, { type ReactNode } from "react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "@heroui/react";
import { Button } from "../Button/Button";

export interface ConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  cancelLabel?: string;
  confirmLabel: string;
  onConfirm: () => void;
  /** Style of the confirm button (e.g. "danger" for destructive actions). */
  confirmVariant?: "primary" | "secondary" | "danger";
}

export function ConfirmModal({
  isOpen,
  onClose,
  title,
  children,
  cancelLabel = "Cancel",
  confirmLabel,
  onConfirm,
  confirmVariant = "primary",
}: ConfirmModalProps): React.ReactElement {
  return (
    <Modal isOpen={isOpen} onClose={onClose} placement="center">
      <ModalContent>
        <ModalHeader className="flex flex-col gap-1">{title}</ModalHeader>
        <ModalBody>{children}</ModalBody>
        <ModalFooter>
          <Button variant="secondary" type="button" onClick={onClose}>
            {cancelLabel}
          </Button>
          <Button variant={confirmVariant} type="button" onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
