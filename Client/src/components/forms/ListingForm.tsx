import { Button, Grid2, MenuItem, Stack, TextField } from "@mui/material";
import { FormEvent, useState } from "react";
import { CONDITIONS, LOCATION_TYPES, PROPERTY_TYPES } from "../../types/constants";
import { ListingPayload, ListingResponse } from "../../types/api";

type Props = {
  initial?: Partial<ListingResponse>;
  submitLabel: string;
  onSubmit: (payload: ListingPayload) => Promise<void>;
};

function toPayload(source: Record<string, FormDataEntryValue>): ListingPayload {
  return {
    title: String(source.title ?? ""),
    description: String(source.description ?? ""),
    priceByn: Number(source.priceByn ?? 0),
    area: Number(source.area ?? 0),
    propertyType: String(source.propertyType) as ListingPayload["propertyType"],
    city: String(source.city ?? ""),
    street: String(source.street ?? ""),
    house: String(source.house ?? ""),
    apartment: String(source.apartment ?? ""),
    district: String(source.district ?? ""),
    locationType: String(source.locationType) as ListingPayload["locationType"],
    rooms: Number(source.rooms ?? 1),
    floor: Number(source.floor ?? 1),
    totalFloors: Number(source.totalFloors ?? 1),
    constructionYear: Number(source.constructionYear ?? 2000),
    condition: String(source.condition) as ListingPayload["condition"],
    photoUrls: String(source.photoUrls ?? "").split(",").map((x) => x.trim()).filter(Boolean)
  };
}

export default function ListingForm({ initial, submitLabel, onSubmit }: Props) {
  const [loading, setLoading] = useState(false);

  return (
    <Stack
      component="form"
      spacing={2}
      onSubmit={(e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = new FormData(e.currentTarget);
        const entries = Object.fromEntries(form.entries());
        setLoading(true);
        void onSubmit(toPayload(entries)).finally(() => setLoading(false));
      }}
    >
      <Grid2 container spacing={2}>
        <Grid2 size={{ xs: 12, md: 6 }}><TextField name="title" fullWidth label="Название" defaultValue={initial?.title ?? ""} required /></Grid2>
        <Grid2 size={{ xs: 12, md: 6 }}><TextField name="city" fullWidth label="Город" defaultValue={initial?.city ?? ""} required /></Grid2>
        <Grid2 size={12}><TextField name="description" fullWidth label="Описание" multiline minRows={3} defaultValue={initial?.description ?? ""} required /></Grid2>
        <Grid2 size={{ xs: 12, md: 4 }}><TextField name="priceByn" fullWidth type="number" label="Цена BYN" defaultValue={initial?.priceByn ?? ""} required /></Grid2>
        <Grid2 size={{ xs: 12, md: 4 }}><TextField name="area" fullWidth type="number" label="Площадь" defaultValue={initial?.area ?? ""} required /></Grid2>
        <Grid2 size={{ xs: 12, md: 4 }}>
          <TextField name="propertyType" select fullWidth label="Тип" defaultValue={initial?.propertyType ?? PROPERTY_TYPES[0]} required>
            {PROPERTY_TYPES.map((v) => <MenuItem key={v} value={v}>{v}</MenuItem>)}
          </TextField>
        </Grid2>
        <Grid2 size={{ xs: 12, md: 4 }}><TextField name="street" fullWidth label="Улица" defaultValue={initial?.street ?? ""} required /></Grid2>
        <Grid2 size={{ xs: 12, md: 4 }}><TextField name="house" fullWidth label="Дом" defaultValue={initial?.house ?? ""} required /></Grid2>
        <Grid2 size={{ xs: 12, md: 4 }}><TextField name="apartment" fullWidth label="Квартира" defaultValue={initial?.apartment ?? ""} /></Grid2>
        <Grid2 size={{ xs: 12, md: 4 }}><TextField name="district" fullWidth label="Район" defaultValue={initial?.district ?? ""} /></Grid2>
        <Grid2 size={{ xs: 12, md: 4 }}>
          <TextField name="locationType" select fullWidth label="Расположение" defaultValue={initial?.locationType ?? LOCATION_TYPES[0]} required>
            {LOCATION_TYPES.map((v) => <MenuItem key={v} value={v}>{v}</MenuItem>)}
          </TextField>
        </Grid2>
        <Grid2 size={{ xs: 12, md: 4 }}><TextField name="rooms" fullWidth type="number" label="Комнат" defaultValue={initial?.rooms ?? 1} required /></Grid2>
        <Grid2 size={{ xs: 12, md: 4 }}><TextField name="floor" fullWidth type="number" label="Этаж" defaultValue={initial?.floor ?? 1} required /></Grid2>
        <Grid2 size={{ xs: 12, md: 4 }}><TextField name="totalFloors" fullWidth type="number" label="Всего этажей" defaultValue={initial?.totalFloors ?? 1} required /></Grid2>
        <Grid2 size={{ xs: 12, md: 6 }}><TextField name="constructionYear" fullWidth type="number" label="Год постройки" defaultValue={initial?.constructionYear ?? 2000} required /></Grid2>
        <Grid2 size={{ xs: 12, md: 6 }}>
          <TextField name="condition" select fullWidth label="Состояние" defaultValue={initial?.condition ?? CONDITIONS[0]} required>
            {CONDITIONS.map((v) => <MenuItem key={v} value={v}>{v}</MenuItem>)}
          </TextField>
        </Grid2>
        <Grid2 size={12}>
          <TextField
            name="photoUrls"
            fullWidth
            label="Фото URL через запятую"
            placeholder="https://…/photo.jpg, https://…/other.png"
            helperText="Прямые ссылки на файл изображения (https). Страницы сайтов, а не картинки, не подойдут. Часть хостингов блокирует вставку с чужих сайтов — тогда картинка в браузере не загрузится."
            defaultValue={initial?.photoUrls?.join(", ") ?? ""}
          />
        </Grid2>
      </Grid2>
      <Button disabled={loading} variant="contained" type="submit">{submitLabel}</Button>
    </Stack>
  );
}
