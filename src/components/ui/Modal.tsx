import { colors } from "@/constants/Colors";
import React from "react";
import {
  Modal as RNModal,
  ModalProps as RNModalProps,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface ModalProps extends Omit<RNModalProps, "children"> {
  title?: string;
  children: React.ReactNode;
  onClose?: () => void;
}

export function Modal({
  visible,
  title,
  children,
  onClose,
  ...props
}: ModalProps) {
  return (
    <RNModal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
      {...props}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          {(title || onClose) && (
            <View style={styles.header}>
              <Text style={styles.title}>{title}</Text>
              {onClose && (
                <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                  <Text style={styles.closeText}>✕</Text>
                </TouchableOpacity>
              )}
            </View>
          )}
          <View style={styles.content}>{children}</View>
        </View>
      </View>
    </RNModal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  container: {
    backgroundColor: colors.background,
    borderRadius: 16,
    width: "100%",
    maxWidth: 400,
    overflow: "hidden",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.text.DEFAULT,
  },
  closeButton: {
    padding: 4,
  },
  closeText: {
    fontSize: 18,
    color: colors.text.secondary,
  },
  content: {
    padding: 16,
  },
});
