import { useState, memo, useEffect } from 'react';
import { Input } from 'antd';
import { parseBRL, formatBRL, maskMoney } from '../../utils/masks';

interface Props {
  value: number;
  onChange: (val: number) => void;
  placeholder?: string;
  style?: React.CSSProperties;
}

function MoneyInput({ value, onChange, placeholder = '0,00', style }: Props) {
  const [str, setStr] = useState(value ? formatBRL(value) : '');

  useEffect(() => {
    // Sincroniza se o valor vier de fora (ex: limpar o formulário)
    if (!value && str) {
      setStr('');
    }
  }, [value]);

  const handleChange = (raw: string) => {
    const masked = maskMoney(raw);
    setStr(masked);
    onChange(parseBRL(masked));
  };

  const handleBlur = () => {
    const v = parseBRL(str);
    setStr(v > 0 ? formatBRL(v) : '');
  };

  return (
    <Input
      value={str}
      placeholder={placeholder}
      prefix="R$"
      style={style}
      onChange={e => handleChange(e.target.value)}
      onBlur={handleBlur}
    />
  );
}

export default memo(MoneyInput);
