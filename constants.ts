import { Slide } from './types';

// Helper function to generate stars. This will be replaced by a React component later.
// However, the raw HTML content already uses this function, so for now, we include a dummy or convert the content.
// Since the content is already hardcoded with `getStars`, we must keep it in this raw HTML string form.
// In a real React app, we would pass rating and render stars dynamically.
const getStars = (rating: number) => {
  let stars = '';
  for (let i = 1; i <= 5; i++) {
    stars += `<span class="${i <= rating ? 'text-yellow-400' : 'text-gray-300'} text-xl">★</span>`;
  }
  return stars;
};

export const slides: Slide[] = [
  // Slide 1: Summary
  {
    title: 'สรุปภาพรวมและผลการประเมิน',
    content: `
      <div class="grid md:grid-cols-2 gap-8 items-start h-full">
          <div class="space-y-6">
              <h2 class="text-3xl md:text-4xl font-extrabold text-indigo-800 border-l-4 border-indigo-500 pl-4">วัตถุประสงค์โครงการ</h2>
              <p class="text-gray-700 text-lg leading-relaxed">โครงการนี้มีวัตถุประสงค์เพื่อสุ่มตรวจสอบมาตรฐานการทำงานของคุณแม่บ้านและทดสอบการใช้งานแอปพลิเคชันในการจองบริการ เพื่อนำข้อมูลไปวิเคราะห์และปรับปรุงคุณภาพการให้บริการอย่างต่อเนื่อง</p>
              
              <div class="mt-8 p-6 bg-indigo-50 border-t-4 border-indigo-500 rounded-lg shadow-md">
                  <p class="text-xl font-semibold text-indigo-800 mb-3">ข้อค้นพบเชิงคุณภาพ (6 รายการใช้บริการ)</p>
                  <p class="text-gray-700 font-medium mb-2"><span class="text-green-800">✅ 2 เคส (33.3%):</span> ให้คะแนนสูง (พึงพอใจเต็ม 100%, ใส่ใจรายละเอียดสูง)</p>
                  <p class="text-gray-700 font-medium mb-2"><span class="text-yellow-800">⚠️ 2 เคส (33.3%):</span> คะแนนปานกลาง (ผลงานครบ แต่มีจุดตกหล่น/ข้อบกพร่องเล็กน้อย)</p>
                  <p class="text-gray-700 font-medium"><span class="text-red-800">❌ 2 เคส (33.3%):</span> เรตติ้งต่ำมาก (ปัญหาด้านคุณภาพ, ทัศนคติ, การสื่อสาร)</p>
              </div>
          </div>
          
          <div class="relative w-full flex justify-center items-start p-4 bg-white rounded-xl shadow-custom min-h-[320px]">
              <div class="w-full space-y-4">
                  <h3 class="text-xl font-semibold text-gray-800 text-center border-b pb-2">สรุปผลการประเมินระดับความพึงพอใจ</h3>
                  <div class="overflow-x-auto">
                      <table class="min-w-full divide-y divide-gray-200 rounded-lg">
                          <thead class="bg-indigo-100">
                              <tr>
                                  <th class="px-4 py-3 text-left text-sm font-medium text-indigo-900 uppercase tracking-wider rounded-tl-lg">
                                      ระดับความพึงพอใจ
                                  </th>
                                  <th class="px-4 py-3 text-center text-sm font-medium text-indigo-900 uppercase tracking-wider">
                                      จำนวน (เคส)
                                  </th>
                                  <th class="px-4 py-3 text-center text-sm font-medium text-indigo-900 uppercase tracking-wider rounded-tr-lg">
                                      เปอร์เซ็นต์
                                  </th>
                              </tr>
                          </thead>
                          <tbody class="bg-white divide-y divide-gray-200">
                              <tr class="hover:bg-green-50">
                                  <td class="px-4 py-2 whitespace-nowrap text-base font-medium text-green-700">พึงพอใจมาก</td>
                                  <td class="px-4 py-2 whitespace-nowrap text-center text-base text-gray-900">2</td>
                                  <td class="px-4 py-2 whitespace-nowrap text-center text-base text-gray-900">33.3%</td>
                              </tr>
                              <tr class="hover:bg-yellow-50">
                                  <td class="px-4 py-2 whitespace-nowrap text-base font-medium text-yellow-700">พอใจ-ปานกลาง</td>
                                  <td class="px-4 py-2 whitespace-nowrap text-center text-base text-gray-900">2</td>
                                  <td class="px-4 py-2 whitespace-nowrap text-center text-base text-gray-900">33.3%</td>
                              </tr>
                              <tr class="hover:bg-red-50">
                                  <td class="px-4 py-2 whitespace-nowrap text-base font-medium text-red-700">ไม่พอใจ</td>
                                  <td class="px-4 py-2 whitespace-nowrap text-center text-base text-gray-900">2</td>
                                  <td class="px-4 py-2 whitespace-nowrap text-center text-base text-gray-900">33.3%</td>
                              </tr>
                              <tr class="bg-gray-50 font-bold">
                                  <td class="px-4 py-2 whitespace-nowrap text-base text-gray-800 rounded-bl-lg">รวม</td>
                                  <td class="px-4 py-2 whitespace-nowrap text-center text-base text-gray-800">6</td>
                                  <td class="px-4 py-2 whitespace-nowrap text-center text-base text-gray-800 rounded-br-lg">100%</td>
                              </tr>
                          </tbody>
                      </table>
                  </div>
                  
                  <div class="mt-4 p-3 text-center bg-red-100 text-red-800 font-bold rounded-lg shadow-sm">
                      มีถึง 66.7% (2 ใน 3) ของคุณลูกค้ายังไม่ได้รับบริการที่ดีเยี่ยมอย่างแท้จริง
                  </div>
              </div>
          </div>
      </div>
    `,
  },
  // Slide 2: Key Highlights
  {
    title: 'Key Highlights - จุดเด่นที่ได้รับการชื่นชม',
    content: `
      <div class="space-y-8 h-full">
          <h2 class="text-3xl md:text-4xl font-extrabold text-indigo-800 border-l-4 border-indigo-500 pl-4">Key Highlights - จุดเด่นที่ได้รับการชื่นชม</h2>
          
          <div class="grid md:grid-cols-3 gap-6">
              <div class="bg-white p-6 rounded-xl shadow-custom border-t-4 border-green-500">
                  <h3 class="font-bold text-xl text-green-700 mb-3 flex items-center">
                      <svg class="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                      ความพร้อมและตรงต่อเวลา
                  </h3>
                  <ul class="list-disc ml-5 text-gray-700 space-y-1 text-sm md:text-base">
                      <li>มาถึงก่อนเวลานัดหมาย & โทรยืนยันล่วงหน้า/เช็กอิน</li>
                      <li>แต่งกายสุภาพเรียบร้อย (พร้อมชุดยูนิฟอร์มและอุปกรณ์ป้องกัน)</li>
                      <li>เตรียมอุปกรณ์ครบครัน (น้ำยา BeShine, รถเข็น/กระเป๋า)</li>
                      <li>กดรับงานและดำเนินการรวดเร็ว</li>
                  </ul>
              </div>

              <div class="bg-white p-6 rounded-xl shadow-custom border-t-4 border-green-500">
                  <h3 class="font-bold text-xl text-green-700 mb-3 flex items-center">
                      <svg class="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                      ความตั้งใจและใส่ใจรายละเอียด
                  </h3>
                  <ul class="list-disc ml-5 text-gray-700 space-y-1 text-sm md:text-base">
                      <li>ทำงานเกินความคาดหมาย (จัดลิ้นชัก, ยกชั้นวางจาน)</li>
                      <li>ใส่ใจจุดเล็กน้อย (จัดเก็บสายไฟ, จัดระเบียบของ)</li>
                      <li>สะอาดทุกซอกทุกมุม (ฝุ่นด้านบน/ใต้เตียง, ขอบบัว, มุ้งลวด)</li>
                      <li>จัดการฝุ่น & เช็ดกระจก/ร่องประตูได้ดีตามที่ร้องขอ</li>
                      <li>ละเอียดถี่ถ้วนในงานเฉพาะจุด</li>
                  </ul>
              </div>

              <div class="bg-white p-6 rounded-xl shadow-custom border-t-4 border-green-500">
                  <h3 class="font-bold text-xl text-green-700 mb-3 flex items-center">
                      <svg class="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857m0 0a5.002 5.002 0 019.288 0M5 13V12a1 1 0 011-1h12a1 1  011 1v1M5 13a2 2 0 002 2h10a2 2 0 002-2M5 13H4M19 13h1m-1-1v1"></path></svg>
                      มารยาทและจิตบริการระดับมืออาชีพ
                  </h3>
                  <ul class="list-disc ml-5 text-gray-700 space-y-1 text-sm md:text-base">
                      <li>สื่อสารดีเยี่ยม: อธิบายงาน, สอบถามความต้องการ, สุภาพขออนุญาต</li>
                      <li>ความสำรวม: ทำงานเงียบ, มีสมาธิ, ไม่พูดมากเกินไป</li>
                      <li>บริการพิเศษ: เก็บขยะไปทิ้ง, เปลี่ยนถุงขยะใหม่</li>
                      <li>แสดงความพยายามและความขยันสูง</li>
                  </ul>
              </div>
          </div>

          <div class="mt-8 text-center p-4 bg-green-50 rounded-lg">
              <p class="text-lg md:text-xl font-bold text-green-800">ตัวอย่างที่ดีเยี่ยม: คุณแม่บ้าน Rungtawan M. (#251011PG9H) และ คุณแม่บ้าน Punnapa J. (#251010YMWC) (พึงพอใจ 100%)</p>
          </div>
      </div>
    `,
  },
  // Slide 3: Pain Points
  {
    title: 'Pain Points: ปัญหาและความไม่สม่ำเสมอ',
    content: `
      <div class="space-y-8 h-full">
          <h2 class="text-3xl md:text-4xl font-extrabold text-indigo-800 border-l-4 border-indigo-500 pl-4">ปัญหาที่พบ (Pain Points)</h2>
          
          <div class="grid md:grid-cols-2 gap-8">
              <div class="space-y-4">
                  <div class="bg-white p-6 rounded-xl shadow-custom border-t-4 border-red-500">
                      <h3 class="font-bold text-xl text-red-700 mb-3 flex items-center">
                          <svg class="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                          ปัญหาด้านมาตรฐานงาน (พบซ้ำ)
                      </h3>
                      <ul class="list-disc ml-5 text-gray-700 space-y-1 text-sm md:text-base">
                          <li><span class="font-bold">ไม่เช็ดแห้ง</span> (พื้น, ห้องน้ำเปียก, มีคราบน้ำ)</li>
                          <li><span class="font-bold">ไม่เรียกให้ตรวจความเรียบร้อย</span>ก่อนกลับ</li>
                          <li>ข้ามจุดที่ถูกมองข้าม (ขอบสวิต์ไฟ, บัวล่าง, ระเบียง, เฟอร์นิเจอร์บางชิ้น)</li>
                          <li>การใช้ผ้าไม่ชัดเจน (ไม่แยกตามจุดใช้งาน)</li>
                          <li>คุณภาพงานไม่สม่ำเสมอ (ละเอียดเฉพาะบางพื้นที่)</li>
                      </ul>
                  </div>
              </div>

              <div class="space-y-4">
                  <div class="bg-white p-6 rounded-xl shadow-custom border-t-4 border-red-500">
                      <h3 class="font-bold text-xl text-red-700 mb-3 flex items-center">
                          <svg class="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"></path></svg>
                          ปัญหาด้านทัศนคติและจิตบริการ (กรณีร้ายแรง)
                      </h3>
                      <ul class="list-disc ml-5 text-gray-700 space-y-1 text-sm md:text-base">
                          <li>ขาดพื้นฐานการบริการ (ไม่ทักทาย, ไม่สอบถาม, ไม่แจ้งเมื่อเสร็จงาน)</li>
                          <li><span class="font-bold text-red-800">ทัศนคติไม่เหมาะสม</span> (เช่น บอก "ไม่ทำตามกฎหรอก")</li>
                          <li><span class="font-bold text-red-800">เสนอจองตรงนอกระบบ</span> (180 บาท/ชม.)</li>
                          <li>ใช้มือถือรับสายบ่อยระหว่างทำงาน</li>
                          <li>ไม่ทำตามที่คุณลูกค้าขอให้เน้น</li>
                      </ul>
                  </div>
              </div>
          </div>
          <div class="mt-8 text-center p-4 bg-red-50 rounded-lg">
              <p class="text-lg md:text-xl font-bold text-red-800">
                  ข้อสรุป: ความแตกต่างระหว่าง "ดีที่สุด" และ "แย่ที่สุด" กว้างมาก ซึ่งเป็นอันตรายที่สุดต่อแบรนด์
              </p>
          </div>
      </div>
    `,
  },
  // Slide 4: Feedback by Person
  {
    title: 'Feedback by Person (ตารางสรุปรายบุคคล)',
    content: `
      <div class="space-y-4 h-full">
          <h2 class="text-3xl md:text-4xl font-extrabold text-indigo-800 border-l-4 border-indigo-500 pl-4 mb-6">สรุปผลรายบุคคล (6 เคส)</h2>
          
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              
              <!-- Card 1: Excellent -->
              <div class="bg-white p-4 rounded-lg shadow-custom border-l-4 border-green-500 text-sm">
                  <div class="font-bold text-gray-800 bg-gray-100 p-2 rounded-t-md">คุณรัตติกาล วังวิเศษ | 19 ต.ค. 2568</div>
                  <div class="p-2 space-y-2">
                      <p><strong>รหัสการจอง:</strong> #251011PG9H</p>
                      <p><strong>คุณแม่บ้าน:</strong> 13423: Rungtawan M.</p>
                      <p><strong>คะแนน:</strong> ${getStars(5)}</p>
                      <p><strong>Highlights:</strong><br>
                          <span class="text-green-800">✅ โทรยืนยันล่วงหน้า 1 วัน, มาก่อน 20 นาที</span><br>
                          <span class="text-green-800">✅ แต่งกายสุภาพเรียบร้อย 100% (พร้อมหมวกคลุมผม, ผ้ากันเปื้อน) และสุภาพขออนุญาตทุกครั้ง</span><br>
                          <span class="text-green-800">✅ เตรียมอุปกรณ์ครบครัน (2 กระเป๋า, น้ำยา BeShine)</span><br>
                          <span class="text-green-800">✅ สะอาดทุกซอกทุกมุม, เก็บขยะไปทิ้งและเปลี่ยนถุงให้</span>
                      </p>
                      <p><strong>Issues:</strong> <span class="text-gray-500">(ไม่มีข้อบกพร่อง)</span></p>
                      <p class="font-semibold italic text-indigo-800 bg-indigo-50 p-2 rounded-md">"พึงพอใจในการรับบริการครั้งนี้ ไม่มีข้อควรปรับปรุง"</p>
                  </div>
              </div>

              <!-- Card 2: Excellent -->
              <div class="bg-white p-4 rounded-lg shadow-custom border-l-4 border-green-500 text-sm">
                  <div class="font-bold text-gray-800 bg-gray-100 p-2 rounded-t-md">คุณพรทิพย์ ทองแถบ | 12 ต.ค. 2568</div>
                  <div class="p-2 space-y-2">
                      <p><strong>รหัสการจอง:</strong> #251010YMWC</p>
                      <p><strong>คุณแม่บ้าน:</strong> 6610: Punnapa J.</p>
                      <p><strong>คะแนน:</strong> ${getStars(5)}</p>
                      <p><strong>Highlights:</strong><br>
                          <span class="text-green-800">✅ โทรแจ้งล่วงหน้า, มาก่อน 10 นาที</span><br>
                          <span class="text-green-800">✅ เตรียมอุปกรณ์ครบครันและจัดเก็บเรียบร้อย (รถเข็นเล็ก, กระเป๋า)</span><br>
                          <span class="text-green-800">✅ มีมารยาทและสอบถามก่อนทุกครั้ง (เช่น จัดเตียง, เปลี่ยนผ้าปู)</span><br>
                          <span class="text-green-800">✅ มีสมาธิ, ไม่ชวนคุย, ใส่ใจรายละเอียดเล็กน้อย (จัดลิ้นชัก, ม้วนสายไฟ)</span><br>
                          <span class="text-green-800">✅ ทำความสะอาดละเอียด (รื้อชั้นวางจาน, เก็บขยะ)</span>
                      </p>
                      <p><strong>Issues:</strong><br>
                          <span class="text-red-800">❌ พื้นบางจุดยังมีคราบ</span><br>
                          <span class="text-red-800">❌ ไม่สวมชุดยูนิฟอร์ม BeNeat</span><br>
                          <span class="text-red-800">❌ ไม่ตรวจเช็กพื้นหลังทำความสะอาดก่อนจบงาน</span>
                      </p>
                      <p class="font-semibold italic text-indigo-800 bg-indigo-50 p-2 rounded-md">"รู้สึกพอใจโดยรวม คุณแม่บ้านตั้งใจ ใส่ใจรายละเอียด..."</p>
                  </div>
              </div>

              <!-- Card 3: Satisfied -->
              <div class="bg-white p-4 rounded-lg shadow-custom border-l-4 border-yellow-500 text-sm">
                  <div class="font-bold text-gray-800 bg-gray-100 p-2 rounded-t-md">คุณ Peeraya P. | 31 ต.ค. 2568</div>
                  <div class="p-2 space-y-2">
                      <p><strong>รหัสการจอง:</strong> #251026Y0TF</p>
                      <p><strong>คุณแม่บ้าน:</strong> 8516: Jenjirapa T.</p>
                      <p><strong>คะแนน:</strong> ${getStars(4)}</p>
                      <p><strong>Highlights:</strong><br>
                          <span class="text-green-800">✅ สื่อสารดี (โทรหลังรับงาน), มาก่อนเวลา</span><br>
                          <span class="text-green-800">✅ แต่งกายเรียบร้อย, นำอุปกรณ์ครบครัน (พร้อมหมวกคลุมผม) และพร้อมทำงาน</span><br>
                          <span class="text-green-800">✅ จัดการเรื่องฝุ่นได้ดีตามที่ร้องขอ</span>
                      </p>
                      <p><strong>Issues:</strong><br>
                          <span class="text-red-800">❌ ข้ามเฟอร์นิเจอร์บางชิ้น (ยังมีฝุ่น)</span><br>
                          <span class="text-red-800">❌ ไม่ทําระเบียงด้านนอก (แม้เวลาอาจจะพอ)</span>
                      </p>
                      <p class="font-semibold italic text-indigo-800 bg-indigo-50 p-2 rounded-md">"พอใจ ทำหน้าที่หลักได้ดี แต่ยังมีจุดที่ต้องปรับปรุง..."</p>
                  </div>
              </div>

              <!-- Card 4: Excellent (despite issues) -->
              <div class="bg-white p-4 rounded-lg shadow-custom border-l-4 border-green-500 text-sm">
                  <div class="font-bold text-gray-800 bg-gray-100 p-2 rounded-t-md">คุณสุคนธา ชัยคำ | 25 ต.ค. 2568</div>
                  <div class="p-2 space-y-2">
                      <p><strong>รหัสการจอง:</strong> #251026Y0TF</p>
                      <p><strong>คุณแม่บ้าน:</strong> 13423: Rungtawan M.</p>
                      <p><strong>คะแนน:</strong> ${getStars(5)}</p>
                      <p><strong>Highlights:</strong><br>
                          <span class="text-green-800">✅ ทำความสะอาดมุ้งลวดและสื่อสารเหตุผลในการไม่ทำ</span><br>
                          <span class="text-green-800">✅ จัดเรียงของ, เก็บสายไฟเรียบร้อย (ไม่ได้ม้วน 3 เครื่อง)</span><br>
                          <span class="text-green-800">✅ ทำความเรียบร้อยเล็กๆ น้อยๆ และใส่ถุงขยะให้ 1 จุด</span><br>
                          <span class="text-green-800">✅ มีความพยายามและความขยันสูง</span>
                      </p>
                      <p><strong>Issues:</strong><br>
                          <span class="text-red-800">❌ ข้ามเฟอร์นิเจอร์บางชิ้น (ยังมีฝุ่น)</span><br>
                          <span class="text-red-800">❌ ไม่ทำระเบียงด้านนอกตัวบ้าน</span><br>
                          <span class="text-red-800">❌ บานประตูหน้าต่างไม่ได้ทำความสะอาด</span><br>
                          <span class="text-red-800">❌ การจัดการผ้าม่านสองชั้นยังไม่เรียบร้อย (ยับ)</span><br>
                          <span class="text-red-800">❌ ทำงานเกินเวลาครึ่งชั่วโมง, เนื้องานไม่ครบ (ห้องน้ำยังไม่สะอาด)</span>
                      </p>
                      <p class="font-semibold italic text-indigo-800 bg-indigo-50 p-2 rounded-md">"ให้ 5 ดาวเพราะความพยายามและความขยัน ทำให้ยอมรับข้อบกพร่องได้"</p>
                  </div>
              </div>

              <!-- Card 5: Failed -->
              <div class="bg-white p-4 rounded-lg shadow-custom border-l-4 border-red-500 text-sm">
                  <div class="font-bold text-gray-800 bg-gray-100 p-2 rounded-t-md">คุณเทพสุรีย์ | 25 ต.ค. 2568</div>
                  <div class="p-2 space-y-2">
                      <p><strong>รหัสการจอง:</strong> #251022MZR4</p>
                      <p><strong>คุณแม่บ้าน:</strong> 3016: Ampa P.</p>
                      <p><strong>คะแนน:</strong> ${getStars(1)}</p>
                      <p><strong>Highlights:</strong><br>
                          <span class="text-green-800">✅ กดรับงานเร็วและมาถึงก่อนเวลา (พร้อมโทรเช็กอิน ณ วันที่เข้าให้บริการ)</span><br>
                          <span class="text-green-800">✅ เตรียมอุปกรณ์ครบครันและแต่งกายเหมาะสม (ตอนมาถึง)</span><br>
                          <span class="text-green-800">✅ เช็ดกระจกรอบบ้านและร่องประตูได้ค่อนข้างดี</span>
                      </p>
                      <p><strong>Issues:</strong><br>
                          <span class="text-red-800">❌ ทัศนคติไม่เหมาะสม (บอก "ไม่ทำตามกฎหรอก", บ่นว่า "บ้านแบบนี้ 3 ชม. ไม่พอ")</span><br>
                          <span class="text-red-800">❌ เสนอจองนอกระบบ (พร้อมชวนคุณแม่บ้านคนอื่น)</span><br>
                          <span class="text-red-800">❌ เปลี่ยนชุดทำงานเป็นชุดลำลองระหว่างทำ</span><br>
                          <span class="text-red-800">❌ ใช้มือถือรับสายบ่อยระหว่างทำงาน</span><br>
                          <span class="text-red-800">❌ คุณภาพงานต่ำ: ไม่เช็ดแห้งหลังล้างห้องน้ำ, สุขภัณฑ์มีคราบ</span><br>
                          <span class="text-red-800">❌ คุณภาพงานต่ำ: ข้ามจุด เช่น ขอบสวิตช์ไฟ, ขอบหน้าต่างระบายอากาศ</span><br>
                          <span class="text-red-800">❌ ของคุณลูกค้าถูกนำไปทิ้งไว้ในห้องเก็บของชั้นบน (ไม่ถามก่อน)</span><br>
                          <span class="text-red-800">❌ พื้นห้องน้ำชั้นบนมีรอยคราบคล้ายโดนน้ำยาแรง</span>
                      </p>
                      <p class="font-semibold italic text-red-800 bg-red-50 p-2 rounded-md">"ทัศนคติและคุณภาพต่ำกว่ามาตรฐานอย่างมาก"</p>
                  </div>
              </div>

              <!-- Card 6: Failed -->
              <div class="bg-white p-4 rounded-lg shadow-custom border-l-4 border-red-500 text-sm">
                  <div class="font-bold text-gray-800 bg-gray-100 p-2 rounded-t-md">คุณกฤษณภัคร (Trainer) | 22 ต.ค. 2568</div>
                  <div class="p-2 space-y-2">
                      <p><strong>รหัสการจอง:</strong> #251021DP75</p>
                      <p><strong>คุณแม่บ้าน:</strong> 12694: Rungrat J.</p>
                      <p><strong>คะแนน:</strong> ${getStars(1)}</p>
                      <p><strong>Highlights:</strong> <span class="text-gray-500">(ไม่มี)</span></p>
                      <p><strong>Issues:</strong><br>
                          <span class="text-red-800">❌ ขาดจิตบริการพื้นฐาน (ไม่ทักทาย, ไม่ยิ้ม, ไม่สอบถามความต้องการ)</span><br>
                          <span class="text-red-800">❌ ไม่โทรยืนยันการเข้าใช้บริการล่วงหน้า</span><br>
                          <span class="text-red-800">❌ คุณภาพงานต่ำกว่ามาตรฐาน: ไม่สะอาดหลายจุด (ห้องน้ำ, ห้องครัว, ห้องแต่งตัว, ห้องนอน)</span><br>
                          <span class="text-red-800">❌ คุณภาพงานต่ำกว่ามาตรฐาน: ไม่ทำตามที่คุณลูกค้าขอให้เน้น, ข้ามการทำความสะอาดอุปกรณ์ไฟฟ้า/กระจก</span><br>
                          <span class="text-red-800">❌ การจัดเก็บสิ่งของไม่เรียบร้อย, ไม่เปลี่ยนถุงขยะ, จัดเก็บสายไฟพันกัน</span><br>
                          <span class="text-red-800">❌ ทัศนคติไม่เหมาะสม: ทำงานเกินเวลาแต่ไม่สะอาด, ไม่เรียกตรวจงาน, ไม่แจ้งเมื่อเสร็จงาน</span>
                      </p>
                      <p class="font-semibold italic text-red-800 bg-red-50 p-2 rounded-md">"ไม่มีจิตบริการและไม่ทำตามที่ขอ - ผิดหวังทุกมิติ"</p>
                  </div>
              </div>

          </div>
      </div>
    `,
  },
  
  // Slide 5: Recommendations
  {
    title: 'ข้อเสนอแนะ (Recommendations)',
    content: `
      <div class="space-y-6 h-full">
          <h2 class="text-3xl md:text-4xl font-extrabold text-indigo-800 border-l-4 border-indigo-500 pl-4">แผนการดำเนินการ (Action Plan)</h2>
          <p class="text-lg text-gray-700">จากข้อค้นพบ สรุปเป็น 5 แผนงานหลักที่ต้องดำเนินการดังนี้:</p>
          <div class="overflow-x-auto">
              <table class="min-w-full divide-y divide-gray-200 shadow-custom rounded-lg">
                  <thead class="bg-indigo-100">
                      <tr>
                          <th class="px-4 py-3 text-left text-sm font-medium text-indigo-900 uppercase tracking-wider rounded-tl-lg">Solution (5 ข้อหลัก)</th>
                          <th class="px-4 py-3 text-left text-sm font-medium text-indigo-900 uppercase tracking-wider">Action Steps (ขั้นตอนดำเนินการ)</th>
                          <th class="px-4 py-3 text-center text-sm font-medium text-indigo-900 uppercase tracking-wider">Timeline</th>
                          <th class="px-4 py-3 text-left text-sm font-medium text-indigo-900 uppercase tracking-wider">ผู้รับผิดชอบ</th>
                          <th class="px-4 py-3 text-left text-sm font-medium text-indigo-900 uppercase tracking-wider rounded-tr-lg">Expected Outcomes</th>
                      </tr>
                  </thead>
                  <tbody class="bg-white divide-y divide-gray-200 text-sm">
                      <tr class="hover:bg-gray-50">
                          <td class="px-4 py-3 font-bold">1. สร้างมาตรฐานงาน (SOP)</td>
                          <td class="px-4 py-3">Checklist รายห้อง, กำหนดจุดห้ามข้าม (บัว, สวิตช์ไฟ, เช็ดแห้ง)</td>
                          <td class="px-4 py-3 text-center font-medium text-red-800">1 เดือน</td>
                          <td class="px-4 py-3">PR/Trainer</td>
                          <td class="px-4 py-3 text-green-800">ยกระดับคุณภาพงานบริการให้สม่ำเสมอและเป็นไปในทิศทางเดียวกันทั่วทั้งองค์กร</td>
                      </tr>
                      <tr class="hover:bg-gray-50">
                          <td class="px-4 py-3 font-bold">2. สร้างมาตรฐาน Service Mind</td>
                          <td class="px-4 py-3">บังคับขั้นตอน Pre/During/Post (โทรยืนยัน, เรียกตรวจงาน)</td>
                          <td class="px-4 py-3 text-center font-medium text-red-800">1 เดือน</td>
                          <td class="px-4 py-3">PR/Trainer</td>
                          <td class="px-4 py-3 text-green-800">เสริมสร้างประสบการณ์ที่ดีและความผูกพันของคุณลูกค้ากับแบรนด์</td>
                      </tr>
                      <tr class="hover:bg-gray-50">
                          <td class="px-4 py-3 font-bold">3. กฎรับงานนอกระบบ</td>
                          <td class="px-4 py-3">สื่อสารกฎและบทลงโทษที่ชัดเจน (ยุติสัญญา)</td>
                          <td class="px-4 py-3 text-center font-medium text-red-800">1 เดือน</td>
                          <td class="px-4 py-3">PR/Trainer</td>
                          <td class="px-4 py-3 text-green-800">รักษาความน่าเชื่อถือและความปลอดภัยของระบบ พร้อมปกป้องแบรนด์ในระยะยาว</td>
                      </tr>
                      <tr class="hover:bg-gray-50">
                          <td class="px-4 py-3 font-bold">4. อบรมน้ำยาและอุปกรณ์</td>
                          <td class="px-4 py-3">อบรมการแยกผ้า, การใช้น้ำยา, จำนวนผ้าขั้นต่ำ</td>
                          <td class="px-4 py-3 text-center font-medium text-red-800">1 เดือน</td>
                          <td class="px-4 py-3">PR/Trainer</td>
                          <td class="px-4 py-3 text-green-800">เพิ่มความเชี่ยวชาญในการใช้อุปกรณ์ ลดความเสียหาย และยืดอายุการใช้งานพื้นที่ของคุณลูกค้า</td>
                      </tr>
                      <tr class="hover:bg-gray-50">
                          <td class="px-4 py-3 font-bold">5. ทำระบบตรวจงาน (Audit)</td>
                          <td class="px-4 py-3">สุ่มตรวจ QA, Digital Checklist, ถ่ายภาพก่อน-หลัง (บังคับ)</td>
                          <td class="px-4 py-3 text-center">1 เดือน</td>
                          <td class="px-4 py-3">SM</td>
                          <td class="px-4 py-3 text-green-800">สร้างกลไกการตรวจสอบและปรับปรุงคุณภาพงานบริการอย่างต่อเนื่องและมีประสิทธิภาพ</td>
                      </tr>
                  </tbody>
              </table>
          </div>
      </div>
    `,
  },

  // Slide 6 (Summary & Next Steps) - UPDATED
  {
    title: 'สรุปและขั้นตอนต่อไป (Summary & Next Steps)',
    content: `
      <div class="space-y-8 h-full">
          <div class="bg-red-50 border-l-4 border-red-500 p-6 rounded-lg shadow-md">
              <h2 class="text-2xl md:text-3xl font-extrabold text-red-800 mb-2">
                  ข้อสรุปสำคัญ
              </h2>
              <p class="text-lg font-semibold text-gray-800 leading-relaxed">
                  "การมีคุณแม่บ้านที่ดีเยี่ยม 2-3 คน ไม่ได้การันตีความสำเร็จ แต่การทำให้ทุกคนดีอย่างสม่ำเสมอต่างหากที่สร้างความเชื่อมั่นให้แบรนด์"
              </p>
          </div>
          <h2 class="text-3xl md:text-4xl font-extrabold text-indigo-800 border-l-4 border-indigo-500 pl-4">ขั้นตอนต่อไป</h2>
          
          <div class="grid md:grid-cols-3 gap-6">
              <div class="bg-white p-6 rounded-xl shadow-custom border-t-4 border-yellow-500">
                  <h3 class="font-bold text-xl text-yellow-700 mb-3">Quick Wins (ทำได้ทันที)</h3>
                  <ul class="list-disc ml-5 text-gray-700 space-y-1 text-sm md:text-base">
                      <li>บังคับใช้กฎ "โทรยืนยัน" และ "เรียกตรวจงาน"</li>
                      <li>สื่อสารกฎ "ห้ามรับงานนอกระบบ" และบทลงโทษ</li>
                      <li>อบรมการใช้น้ำยาและอุปกรณ์ใหม่</li>
                      <li>เน้นย้ำและสื่อสารจุดที่ห้ามพลาดในการทำความสะอาด (เช่น ไม่เช็ดแห้ง, ขอบบัว, สวิตช์ไฟ)</li>
                      <li>
                          <strong>Reward สำหรับความเป็นเลิศ:</strong>
                          <ul class="list-disc ml-5 mt-1 text-gray-600">
                              <li>ยกย่องคุณแม่บ้านที่ได้รับ Feedback ดีเยี่ยม (เช่น คุณแม่บ้าน Rungtawan M., คุณแม่บ้าน Punnapa J.)</li>
                              <li>โบนัสพิเศษสำหรับคะแนนความพึงพอใจสูง</li>
                              <li>"Employee of the Month" พร้อมรางวัล</li>
                          </ul>
                      </li>
                  </ul>
              </div>

              <div class="bg-white p-6 rounded-xl shadow-custom border-t-4 border-blue-500">
                  <h3 class="font-bold text-xl text-blue-700 mb-3">Medium-term (1-3 เดือน)</h3>
                  <ul class="list-disc ml-5 text-gray-700 space-y-1 text-sm md:text-base">
                      <li>พัฒนาแอป (ระบบ Tracking, Checklist)</li>
                      <li>เพิ่มการแจ้งเตือนกรณีมีการแจ้งปัญหาเข้าไปทางแอป</li>
                      <li>แสดงสถานะ: รับเรื่อง → กำลังดำเนินการ → เสร็จสิ้น</li>
                      <li>
                          <strong>ระบบ Punishment</strong>
                          <ul class="list-disc ml-5 mt-1 text-gray-600">
                              <li>ใบเตือนสำหรับปัญหาซ้ำ (เช่น ไม่เช็ดแห้ง, ข้ามจุด)</li>
                              <li>ระงับการส่งงานชั่วคราวสำหรับกรณีร้ายแรง</li>
                              <li>ยุติสัญญาสำหรับทัศนคติไม่เหมาะสม</li>
                          </ul>
                      </li>
                      <li>
                          <strong>ทำ Video/Case Study (จัดการองค์ความรู้)</strong>
                          <ul class="list-disc ml-5 mt-1 text-gray-600">
                              <li>บันทึก Video: "วิธีทำงานของคุณแม่บ้านดีเด่น"</li>
                              <li>Case Study ทั้งดีและไม่ดี</li>
                              <li>Weekly Sharing Session</li>
                              <li>Buddy System - คุณแม่บ้านดีเด่นเป็นพี่เลี้ยง</li>
                          </ul>
                      </li>
                  </ul>
              </div>

              <div class="bg-white p-6 rounded-xl shadow-custom border-t-4 border-green-500">
                  <h3 class="font-bold text-xl text-green-700 mb-3">Long-term (3-6 เดือน)</h3>
                  <ul class="list-disc ml-5 text-gray-700 space-y-1 text-sm md:text-base">
                      <li>สร้างวัฒนธรรมองค์กร "Excellence in Detail"</li>
                      <li>สร้าง Career Path ที่ชัดเจน</li>
                      <li>ระบบประเมินผลต่อเนื่อง (Monthly Review)</li>
                  </ul>
              </div>
          </div>

          <div class="mt-8 text-center p-4 bg-gray-100 rounded-lg shadow-inner">
              <p class="text-lg font-bold text-gray-800"></p>
          </div>
      </div>
    `,
  },
];