import { useState } from 'react';
import { ButtonFormat } from '../../../../core/components/button-format';
import { ContainerFormat } from '../../../../core/components/container-format';
import { SnackBarFormat } from '../../../../core/components/snack-bar-format';
import { TextFieldFormat } from '../../../../core/components/text-field-format';
import { AppIcon } from '../../../../core/theme/app_icon';
import { AppValidators } from '../../../../core/utils/app_validators';
import type { CreateDepositDto } from '../../data/models/deposit.dto';
import type { Deposit } from '../../domain/entities/deposit.entity';
import { DEPOSIT_FIELDS, SENSOR_RANGES, type SensorTypeCode } from '../types/dashboard.types';
import styles from '../pages/details_deposit-page.module.css';

type FormKey = typeof DEPOSIT_FIELDS[number]['key'] | 'latitude' | 'longitude' | 'ip';
interface SensorForm { state: boolean; min: number; max: number; }
interface DepositFormData extends Record<FormKey, string> { sensors: Record<SensorTypeCode, SensorForm>; }

export interface DepositFormProps {
  initialDeposit?: Deposit;
  submitLabel: string;
  isLoading: boolean;
  error?: string | null;
  onSubmit: (dto: CreateDepositDto) => Promise<boolean | Deposit | null>;
}

const HINTS: Record<typeof DEPOSIT_FIELDS[number]['key'], string> = { name: 'Nombre para identificar tu depósito.', capacity: 'Rango: 0 - 100000 L', installation_height: 'Rango: 0 - 1000 cm', fill_gap: 'Rango: 0 - 100 cm' };
const SENSOR_CODES = Object.keys(SENSOR_RANGES) as SensorTypeCode[];
const SENSOR_META: Record<SensorTypeCode, { label: string; active: string; thumb: string; icon: (a: boolean) => React.ReactNode }> = {
  'HC-SR04': { label: 'Sensor de nivel', active: styles.sensorActiveLevel, thumb: styles.thumbLevel, icon: (a) => <AppIcon.waterDrop color={a ? 'var(--color-parameter-aqua)' : 'var(--color-text-secondary)'} /> },
  'PH-4502C': { label: 'Sensor de pH', active: styles.sensorActivePh, thumb: styles.thumbPh, icon: (a) => <AppIcon.ph color={a ? 'var(--color-parameter-ph)' : 'var(--color-text-secondary)'} /> },
  'TS300B': { label: 'Sensor de turbidez', active: styles.sensorActiveTurbidity, thumb: styles.thumbTurbidity, icon: (a) => <AppIcon.water color={a ? 'var(--color-parameter-turbidity)' : 'var(--color-text-secondary)'} /> },
};

const initForm = (d?: Deposit): DepositFormData => ({
  name: d?.name || '', ip: d?.ip || '',
  capacity: String(d?.capacity ?? 1000), installation_height: String(d?.installation_height ?? 120), fill_gap: String(d?.fill_gap ?? 10),
  latitude: d?.latitude != null ? String(d.latitude) : '', longitude: d?.longitude != null ? String(d.longitude) : '',
  sensors: Object.fromEntries(SENSOR_CODES.map((c) => {
    const s = d?.sensors?.find((x) => x.type === c);
    return [c, { state: s?.state ?? true, min: s?.min_value ?? SENSOR_RANGES[c].defaultMin, max: s?.max_value ?? SENSOR_RANGES[c].defaultMax }];
  })) as Record<SensorTypeCode, SensorForm>,
});

// Formulario modular de depósito separado en tarjetas ContainerFormat
export function DepositForm({ initialDeposit, submitLabel, isLoading, error, onSubmit }: DepositFormProps) {
  const [form, setForm] = useState<DepositFormData>(() => initForm(initialDeposit));
  const [notice, setNotice] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const setField = (key: FormKey, val: string) => setForm((f) => ({ ...f, [key]: val }));
  const setSensor = (c: SensorTypeCode, patch: Partial<SensorForm>) => setForm((f) => ({ ...f, sensors: { ...f.sensors, [c]: { ...f.sensors[c], ...patch } } }));

  const handleLocate = () => localStorage.getItem('pref_location') === 'false'
    ? setNotice({ message: 'Activa el permiso de ubicación en tu Perfil.', type: 'error' })
    : navigator.geolocation?.getCurrentPosition(
      ({ coords }) => setForm((f) => ({ ...f, latitude: coords.latitude.toFixed(6), longitude: coords.longitude.toFixed(6) })),
      () => setNotice({ message: 'No fue posible acceder a tu ubicación actual.', type: 'error' }),
    );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!SENSOR_CODES.some((c) => form.sensors[c].state)) return setNotice({ message: 'Activa al menos un sensor.', type: 'error' });
    if (!form.latitude || !form.longitude) return setNotice({ message: 'Obtén la ubicación del depósito antes de guardar.', type: 'error' });
    const ok = await onSubmit({
      name: form.name.trim(), ip: form.ip.trim() || undefined,
      capacity: Number(form.capacity), installation_height: Number(form.installation_height), fill_gap: Number(form.fill_gap),
      latitude: Number(form.latitude), longitude: Number(form.longitude),
      sensors: SENSOR_CODES.map((c) => ({ type: c, unit: SENSOR_RANGES[c].unit, state: form.sensors[c].state, min_value: form.sensors[c].min, max_value: form.sensors[c].max })),
    });
    if (ok) setNotice({ message: 'Información guardada correctamente.', type: 'success' });
  };

  return (
    <form onSubmit={handleSubmit} className="col-gap">
      {(notice || error) && <SnackBarFormat message={error || notice!.message} type={error ? 'error' : notice!.type} />}

      <ContainerFormat variant="primary">
        <h3>Información del kit y medidas</h3>
        <p>Valores necesarios para identificar tu kit y calcular el nivel del depósito.</p>
        <div className={styles.formGrid}>
          {DEPOSIT_FIELDS.map((f) => (
            <TextFieldFormat key={f.key} label={f.label} type={f.type} min={f.type === 'number' ? 0 : undefined} value={form[f.key]} onChange={(e) => setField(f.key, e.target.value)} validator={f.type === 'number' ? AppValidators.validateNumber : AppValidators.validateRequired} helperText={HINTS[f.key]} required />
          ))}
          <TextFieldFormat label="Dirección MAC del kit" value={form.ip} onChange={(e) => setField('ip', e.target.value)} validator={AppValidators.validateMac} placeholder="Ej: D4:8A:FC:A5:B0:D4" helperText="Código único impreso en el dispositivo." required />
        </div>
      </ContainerFormat>

      <ContainerFormat variant="primary">
        <div className="col-gap">
          <div><h3>Sensores instalados</h3><p>Selecciona los sensores que tiene tu kit. Solo recibirás las mediciones y notificaciones de los sensores activos.</p></div>
          <div className={styles.sensorToggles}>
            {SENSOR_CODES.map((c) => {
              const active = form.sensors[c].state;
              return <button key={c} type="button" onClick={() => setSensor(c, { state: !active })} className={`${styles.sensorBtn} ${active ? SENSOR_META[c].active : ''}`}>{SENSOR_META[c].icon(active)}<span>{SENSOR_META[c].label}</span></button>;
            })}
          </div>
        </div>
      </ContainerFormat>

      <ContainerFormat variant="primary">
        <div className="col-gap">
          <div><h3>Umbrales</h3><p>Define los límites seguros para tu agua. Recibirás una alerta si el nivel baja o sube demasiado, si el pH sale del rango seguro (acidez o alcalinidad) o si la turbidez (suciedad o partículas suspendidas) supera el valor límite.</p></div>
          {SENSOR_CODES.filter((c) => form.sensors[c].state).map((c) => {
            const r = SENSOR_RANGES[c], s = form.sensors[c], isSingle = c === 'TS300B';
            const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, Number.isNaN(v) ? lo : v));
            return (
              <div key={c} className={styles.sensorRow}>
                <div className="row-between">
                  <span className="font-semibold">{isSingle ? `${r.name} máxima` : `${r.name} permitido`} ({r.unit})</span>
                  <div className={styles.exactInputs}>
                    {!isSingle && <><input type="number" className={styles.exactInput} min={r.min} max={s.max} step={r.step} value={s.min} onChange={(e) => setSensor(c, { min: clamp(Number(e.target.value), r.min, s.max) })} aria-label={`${r.name} mínimo`} /><span>–</span></>}
                    <input type="number" className={styles.exactInput} min={isSingle ? r.min : s.min} max={r.max} step={r.step} value={s.max} onChange={(e) => setSensor(c, { max: clamp(Number(e.target.value), isSingle ? r.min : s.min, r.max) })} aria-label={`${r.name} máximo`} />
                  </div>
                </div>
                <div className={styles.dualRange}>
                  <div className={styles.dualTrack} />
                  {!isSingle && <input type="range" className={`${styles.dualInput} ${SENSOR_META[c].thumb}`} min={r.min} max={r.max} step={r.step} value={s.min} onChange={(e) => setSensor(c, { min: Math.min(Number(e.target.value), s.max) })} aria-label={`Slider mínimo ${r.name}`} />}
                  <input type="range" className={`${styles.dualInput} ${SENSOR_META[c].thumb}`} min={r.min} max={r.max} step={r.step} value={s.max} onChange={(e) => setSensor(c, { max: Math.max(Number(e.target.value), isSingle ? r.min : s.min) })} aria-label={`Slider máximo ${r.name}`} />
                </div>
              </div>
            );
          })}
        </div>
      </ContainerFormat>

      <ContainerFormat variant="primary">
        <div className="row-between">
          <div className="col-gap">
            <div>
              <h3>Ubicación del depósito</h3>
              <p>Guarda las coordenadas geográficas del depósito para visualizarlo en el mapa.</p>
            </div>
            <p className="font-semibold">{form.latitude && form.longitude ? `Ubicación establecida: ${form.latitude}, ${form.longitude}` : 'Sin ubicación establecida'}</p>
          </div>
          <ButtonFormat type="button" variant="secondary" onClick={handleLocate}><AppIcon.location /> Obtener mi ubicación</ButtonFormat>
        </div>
      </ContainerFormat>

      <div className="row-end"><ButtonFormat type="submit" variant="primary" isLoading={isLoading}>{submitLabel}</ButtonFormat></div>
    </form>
  );
}

export default DepositForm;
