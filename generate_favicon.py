import base64

input_path = r'C:/Users/Owner/.gemini/antigravity/brain/050b888c-88f0-492e-a447-63ac723bb38d/voice_input_favicon_1764441302224.png'
output_path = 'src/assets/favicon.ts'

with open(input_path, 'rb') as f:
    data = base64.b64encode(f.read()).decode('utf-8')

with open(output_path, 'w') as f:
    f.write(f'export const faviconBase64 = "{data}";')
