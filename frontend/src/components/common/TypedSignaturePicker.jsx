import { SIGNATURE_FONTS, getSignatureFont } from '../../utils/signatureFonts.js';

export function TypedSignaturePicker({
  typedName,
  onNameChange,
  selectedFont,
  onFontChange,
  inputId = 'typed-name',
  required = false,
}) {
  const activeFont = getSignatureFont(selectedFont);
  const fontSelectId = `${inputId}-font`;

  return (
    <div>
      <div className="formfield">
        <label htmlFor={inputId}>Full Legal Name</label>
        <input
          id={inputId}
          value={typedName}
          onChange={(e) => onNameChange(e.target.value)}
          placeholder="Type your name"
          required={required}
        />
      </div>

      <div className="formfield">
        <label htmlFor={fontSelectId}>Signature Style</label>
        <select
          id={fontSelectId}
          value={activeFont.id}
          onChange={(e) => onFontChange(e.target.value)}
          style={{ cursor: 'pointer', fontSize: '14px' }}
        >
          {SIGNATURE_FONTS.map((font) => (
            <option
              key={font.id}
              value={font.id}
              style={{
                fontFamily: font.fontFamily,
                fontStyle: font.fontStyle,
                fontWeight: font.fontWeight,
              }}
            >
              {font.label}
            </option>
          ))}
        </select>
      </div>

      {typedName?.trim() && (
        <div
          style={{
            background: '#f9fbfa',
            border: '1px solid #dfe9e4',
            borderRadius: '10px',
            padding: '18px 24px',
            fontFamily: activeFont.fontFamily,
            fontStyle: activeFont.fontStyle,
            fontWeight: activeFont.fontWeight,
            fontSize: '30px',
            color: '#123e35',
            letterSpacing: activeFont.letterSpacing,
            margin: '12px 0',
            lineHeight: 1.3,
          }}
        >
          {typedName}
        </div>
      )}
    </div>
  );
}

export default TypedSignaturePicker;
