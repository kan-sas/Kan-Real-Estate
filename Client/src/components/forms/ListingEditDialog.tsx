import { Dialog, DialogContent, DialogTitle } from "@mui/material";
import { ListingPayload, ListingResponse } from "../../types/api";
import ListingForm from "./ListingForm";

type Props = {
  listing: ListingResponse | null;
  open: boolean;
  onClose: () => void;
  onSave: (payload: ListingPayload) => Promise<void>;
};

export default function ListingEditDialog({ listing, open, onClose, onSave }: Props) {
  if (!listing) return null;
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle>Редактировать объявление</DialogTitle>
      <DialogContent>
        <ListingForm
          initial={listing}
          submitLabel="Сохранить изменения"
          onSubmit={async (payload) => {
            await onSave(payload);
            onClose();
          }}
        />
      </DialogContent>
    </Dialog>
  );
}
