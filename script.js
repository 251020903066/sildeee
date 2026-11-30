document.addEventListener("DOMContentLoaded", () => {
  // ================= SLIDE NAVIGATION =================
  const slides = Array.from(document.querySelectorAll(".slide"));
  const dotsContainer = document.getElementById("slideDots");
  const counterEl = document.getElementById("slideCounter");
  const topicEl = document.getElementById("currentTopic");
  let currentIndex = 0;

  slides.forEach((slide, idx) => {
    const dot = document.createElement("div");
    dot.className = "dot-nav" + (idx === 0 ? " active" : "");
    dot.title = slide.dataset.title || `Slide ${idx + 1}`;
    dot.addEventListener("click", () => goToSlide(idx));
    dotsContainer.appendChild(dot);
  });

  function goToSlide(idx) {
    if (idx < 0 || idx >= slides.length) return;
    slides[currentIndex].classList.remove("active");
    dotsContainer.children[currentIndex].classList.remove("active");
    currentIndex = idx;
    slides[currentIndex].classList.add("active");
    dotsContainer.children[currentIndex].classList.add("active");

    const numStr = String(currentIndex + 1).padStart(2, "0");
    const totalStr = String(slides.length).padStart(2, "0");
    counterEl.textContent = `${numStr} / ${totalStr}`;
    topicEl.textContent = `${numStr}. ${slides[currentIndex].dataset.title}`;
  }

  document.getElementById("btnPrev").addEventListener("click", () => goToSlide(currentIndex - 1));
  document.getElementById("btnNext").addEventListener("click", () => goToSlide(currentIndex + 1));

  document.addEventListener("keydown", (e) => {
    if (document.activeElement && document.activeElement.isContentEditable) return;
    if (e.key === "ArrowRight" || e.key === " ") goToSlide(currentIndex + 1);
    if (e.key === "ArrowLeft") goToSlide(currentIndex - 1);
    if (e.key.toLowerCase() === "f") toggleFullscreen();
  });

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  }
  document.getElementById("btnFullscreen").addEventListener("click", toggleFullscreen);

  // ================= SLIDE 3: ARCHITECTURE LAYERS =================
  const layerDetails = {
    ui: {
      title: "Tầng 1: Presentation Layer (Dual UI)",
      desc: "Cung cấp 2 giao diện hoạt động song song trên cùng một lõi nghiệp vụ:",
      bullets: [
        "CinemaWebController.java: REST/MVC Controller xử lý request từ trình duyệt (index.html).",
        "CinemaDesktopApp.java: Ứng dụng Java Swing dành cho nhân viên bán vé trực tiếp tại quầy.",
        "Không chứa logic tính giá hay câu lệnh SQL, đảm bảo Separation of Concerns."
      ]
    },
    service: {
      title: "Tầng 2: Business Logic & Strategy Layer",
      desc: "Trái tim xử lý nghiệp vụ thuần hướng đối tượng (Pure Java OOP):",
      bullets: [
        "BookingService: Kiểm tra ghế trống, khóa ghế, tạo đối tượng Ticket.",
        "TicketPricePolicy & PaymentMethod: Áp dụng đa hình động (Runtime Polymorphism).",
        "BusinessException: Ném ngoại lệ nghiệp vụ rõ ràng khi vi phạm ràng buộc."
      ]
    },
    repo: {
      title: "Tầng 3: Data Access Layer (Repository)",
      desc: "Đóng gói toàn bộ thao tác JDBC với cơ sở dữ liệu:",
      bullets: [
        "SqlCinemaRepository.java: Chuyển đổi ResultSet thành các object Movie, Showtime, Seat, Ticket.",
        "Sử dụng PreparedStatement chống SQL Injection.",
        "Hỗ trợ IdGenerator sinh mã vé/giao dịch tự động."
      ]
    },
    db: {
      title: "Tầng 4: MySQL Relational Database",
      desc: "Lưu trữ bền vững toàn bộ trạng thái rạp chiếu phim (cinema_db.sql):",
      bullets: [
        "Khóa ngoại chặt chẽ giữa movies -> showtimes -> tickets -> payments.",
        "Ràng buộc UNIQUE (showtime_id, seat_code) chống trùng ghế ở mức Database.",
        "Dữ liệu đồng bộ tức thì giữa bản Web và Desktop Swing."
      ]
    }
  };

  const archDetailEl = document.getElementById("archDetail");
  function renderLayerDetail(key) {
    const info = layerDetails[key];
    archDetailEl.innerHTML = `
      <div class="inspector-badge">CHI TIẾT TẦNG KIẾN TRÚC</div>
      <h3 class="panel-title">${info.title}</h3>
      <p style="font-size:13.5px; color:#cbd5e1; margin-bottom:12px;">${info.desc}</p>
      <ul class="feature-list">
        ${info.bullets.map(b => `<li>${b}</li>`).join("")}
      </ul>
    `;
  }
  renderLayerDetail("ui");

  document.querySelectorAll(".arch-layer").forEach(el => {
    el.addEventListener("click", () => {
      document.querySelectorAll(".arch-layer").forEach(x => x.classList.remove("active"));
      el.classList.add("active");
      renderLayerDetail(el.dataset.layer);
    });
  });

  // ================= SLIDE 4: USE CASE FILTER =================
  const filterBtns = document.querySelectorAll(".filter-btn");
  const ucNodes = document.querySelectorAll(".uc-node");
  const actorBoxes = document.querySelectorAll(".actor-box");

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const actor = btn.dataset.actor;

      actorBoxes.forEach(box => {
        box.classList.remove("dimmed", "highlighted");
        if (actor !== "all") {
          if (box.dataset.actorNode === actor) box.classList.add("highlighted");
          else box.classList.add("dimmed");
        }
      });

      ucNodes.forEach(node => {
        node.classList.remove("dimmed", "highlighted");
        if (actor !== "all") {
          const roles = node.dataset.roles.split(" ");
          if (roles.includes(actor)) node.classList.add("highlighted");
          else node.classList.add("dimmed");
        }
      });
    });
  });

  // ================= SLIDE 1 COVER BUTTONS =================
  const btnStart = document.getElementById("btnStartPresentation");
  if (btnStart) btnStart.addEventListener("click", () => goToSlide(1));
  const btnJumpUml = document.getElementById("btnJumpUml");
  if (btnJumpUml) btnJumpUml.addEventListener("click", () => goToSlide(4));

  // ================= SLIDE 5: DOMAIN CLASS INSPECTOR V2 =================
  const classDocsV2 = {
    User: {
      pkg: "◇ model.User",
      title: "User",
      attrs: [
        "- id: String",
        "- fullName: String",
        "- email: String",
        "- phone: String"
      ],
      methods: [
        "+ getId(): String",
        "+ getFullName(): String",
        "+ getRoleDescription(): String (abstract)"
      ],
      rel: "🔗 Lớp cha trừu tượng được kế thừa (Generalization) bởi Customer và Staff."
    },
    Customer: {
      pkg: "◇ model.Customer extends User",
      title: "Customer",
      attrs: [
        "- customerType: CustomerType (NORMAL/STUDENT/VIP)",
        "- loyaltyPoints: int"
      ],
      methods: [
        "+ getCustomerType(): CustomerType",
        "+ addLoyaltyPoints(points: int): void",
        "+ getRoleDescription(): String"
      ],
      rel: "🔗 Kế thừa User; quyết định chiến lược TicketPricePolicy khi tính giá vé."
    },
    Staff: {
      pkg: "◇ model.Staff extends User",
      title: "Staff",
      attrs: [
        "- employeeCode: String",
        "- position: String"
      ],
      methods: [
        "+ getEmployeeCode(): String",
        "+ getPosition(): String",
        "+ getRoleDescription(): String"
      ],
      rel: "🔗 Kế thừa User; đại diện nhân viên bán vé tại quầy Java Swing & quản lý."
    },
    Movie: {
      pkg: "◇ model.Movie",
      title: "Movie",
      attrs: [
        "- id: String",
        "- title: String",
        "- genre: String",
        "- durationMinutes: int"
      ],
      methods: [
        "+ getTitle(): String",
        "+ getDurationMinutes(): int",
        "+ isAgeEligible(age: int): boolean"
      ],
      rel: "🔗 Quan hệ 1 ── * với Showtime (Một phim có nhiều suất chiếu)."
    },
    CinemaRoom: {
      pkg: "◇ model.CinemaRoom",
      title: "CinemaRoom",
      attrs: [
        "- id: String",
        "- roomName: String",
        "- capacity: int"
      ],
      methods: [
        "+ getRoomName(): String",
        "+ getSeats(): List<Seat>"
      ],
      rel: "🔗 Quan hệ Hợp thành 1 ◆── * với Seat (Phòng chiếu quản lý danh sách ghế)."
    },
    Seat: {
      pkg: "◇ model.Seat",
      title: "Seat",
      attrs: [
        "- id: String",
        "- seatCode: String",
        "- type: SeatType (STANDARD/VIP/COUPLE)",
        "- basePrice: double"
      ],
      methods: [
        "+ getSeatCode(): String",
        "+ getBasePrice(): double"
      ],
      rel: "🔗 Quan hệ 1 ── 0..1 với Ticket theo từng suất chiếu cụ thể."
    },
    Showtime: {
      pkg: "◇ model.Showtime",
      title: "Showtime",
      attrs: [
        "- id: String",
        "- movie: Movie",
        "- room: CinemaRoom",
        "- startTime: LocalDateTime"
      ],
      methods: [
        "+ getMovie(): Movie",
        "+ getRoom(): CinemaRoom",
        "+ getStartTime(): LocalDateTime"
      ],
      rel: "🔗 Trung tâm kết nối Movie, CinemaRoom và danh sách Ticket đã đặt (1 ── *)."
    },
    Ticket: {
      pkg: "◇ model.Ticket",
      title: "Ticket",
      attrs: [
        "- id: String",
        "- showtime: Showtime",
        "- seat: Seat",
        "- finalPrice: double"
      ],
      methods: [
        "+ getFinalPrice(): double",
        "+ confirmBooking(): void"
      ],
      rel: "🔗 Quan hệ 1 ── 1 với Payment; lưu giá vé cuối cùng sau Strategy Pattern."
    },
    Payment: {
      pkg: "◇ model.Payment",
      title: "Payment",
      attrs: [
        "- id: String",
        "- amount: double",
        "- method: String",
        "- status: String"
      ],
      methods: [
        "+ markAsPaid(): void",
        "+ getStatus(): String"
      ],
      rel: "🔗 Giao dịch thanh toán gắn liền 1 ── 1 với Ticket (Cash / EWallet / BankTransfer)."
    }
  };

  const inspectorV2El = document.getElementById("classInspectorV2");
  function renderClassInspectorV2(key) {
    const d = classDocsV2[key];
    if (!d || !inspectorV2El) return;
    inspectorV2El.innerHTML = `
      <div>
        <div class="insp-pkg">${d.pkg}</div>
        <div class="insp-title">${d.title}</div>
        <div class="insp-code-block">
          <div class="insp-comment">// Thuộc tính (Attributes)</div>
          ${d.attrs.map(a => `<div class="insp-attr">${a}</div>`).join("")}
        </div>
        <div class="insp-code-block">
          <div class="insp-comment">// Phương thức (Methods)</div>
          ${d.methods.map(m => `<div class="insp-method">${m}</div>`).join("")}
        </div>
      </div>
      <div class="insp-relation-note">${d.rel}</div>
    `;
  }
  renderClassInspectorV2("User");

  document.querySelectorAll(".uml-v2-card").forEach(card => {
    card.addEventListener("click", () => {
      document.querySelectorAll(".uml-v2-card").forEach(c => c.classList.remove("selected"));
      card.classList.add("selected");
      renderClassInspectorV2(card.dataset.class);
    });
  });

  // ================= SLIDE 6: DESIGN PATTERNS =================
  const patternData = {
    pricing: {
      file: "TicketPricePolicy.java & Implementations",
      uml: `«interface» TicketPricePolicy<br>  + calculatePrice(basePrice: double): double<br>        △<br>        ├── NormalCustomerPricePolicy (100%)<br>        ├── StudentPricePolicy (85% - Giảm 15%)<br>        └── VipPricePolicy (75% - Giảm 25%)`,
      code: `public interface TicketPricePolicy {
    double calculatePrice(double basePrice);
}

public class StudentPricePolicy implements TicketPricePolicy {
    @Override
    public double calculatePrice(double basePrice) {
        return basePrice * 0.85; // Ưu đãi 15% sinh viên
    }
}

public class VipPricePolicy implements TicketPricePolicy {
    @Override
    public double calculatePrice(double basePrice) {
        return basePrice * 0.75; // Ưu đãi 25% thẻ VIP
    }
}`
    },
    payment: {
      file: "PaymentMethod.java & Implementations",
      uml: `«interface» PaymentMethod<br>  + pay(amount: double): String<br>        △<br>        ├── CashPayment (Tiền mặt tại quầy)<br>        ├── EWalletPayment (Ví điện tử MoMo/ZaloPay)<br>        └── BankTransferPayment (Chuyển khoản QR)`,
      code: `public interface PaymentMethod {
    String pay(double amount);
}

public class EWalletPayment implements PaymentMethod {
    @Override
    public String pay(double amount) {
        return "Thanh toán Ví điện tử thành công: " + amount + " VND";
    }
}

public class BankTransferPayment implements PaymentMethod {
    @Override
    public String pay(double amount) {
        return "Xác nhận chuyển khoản QR: " + amount + " VND";
    }
}`
    },
    exception: {
      file: "BusinessException.java & BookingService.java",
      uml: `RuntimeException<br>        △<br>        └── BusinessException<br>              (Ném lỗi khi đặt trùng ghế / dữ liệu sai)`,
      code: `public class BusinessException extends RuntimeException {
    public BusinessException(String message) {
        super(message);
    }
}

// Trong BookingService.java:
if (!repository.isSeatAvailable(showtimeId, seatCode)) {
    throw new BusinessException(
        "Ghế " + seatCode + " đã có người đặt trong suất chiếu này!"
    );
}`
    }
  };

  const codeFileNameEl = document.getElementById("codeFileName");
  const codeContentEl = document.getElementById("codeContent");
  const patternUmlBoxEl = document.getElementById("patternUmlBox");

  function renderPattern(key) {
    const p = patternData[key];
    codeFileNameEl.textContent = p.file;
    codeContentEl.textContent = p.code;
    patternUmlBoxEl.innerHTML = p.uml;
  }
  renderPattern("pricing");

  document.querySelectorAll(".pattern-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".pattern-tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      renderPattern(tab.dataset.pattern);
    });
  });

  // ================= SLIDE 7: SEQUENCE DIAGRAM STEPPER =================
  const seqSteps = Array.from(document.querySelectorAll(".seq-step"));
  const seqStatus = document.getElementById("seqStatus");
  const seqDescriptions = [
    "Bước 0 / 6: Sẵn sàng mô phỏng luồng gọi hàm",
    "Bước 1 / 6: UIController gửi yêu cầu bookTicket() sang BookingService",
    "Bước 2 / 6: BookingService truy vấn SqlRepository kiểm tra ghế trống",
    "Bước 3 / 6: Nhánh rẽ [alt] — Nếu ghế đã đặt, ném BusinessException (Đỏ)",
    "Bước 4 / 6: Ghế hợp lệ — Gọi đa hình TicketPricePolicy.calculatePrice()",
    "Bước 5 / 6: Gọi PaymentService thực thi chiến lược thanh toán",
    "Bước 6 / 6: Lưu Ticket vào MySQL và trả hóa đơn về giao diện"
  ];
  let seqIndex = 0;
  let seqTimer = null;

  function updateSeqView() {
    seqSteps.forEach((step, i) => {
      step.classList.toggle("active", i < seqIndex);
    });
    seqStatus.textContent = seqDescriptions[seqIndex];
  }

  document.getElementById("btnSeqNext").addEventListener("click", () => {
    seqIndex = seqIndex < seqSteps.length ? seqIndex + 1 : 1;
    updateSeqView();
  });

  document.getElementById("btnSeqReset").addEventListener("click", () => {
    clearInterval(seqTimer);
    seqIndex = 0;
    updateSeqView();
  });

  document.getElementById("btnSeqAuto").addEventListener("click", () => {
    clearInterval(seqTimer);
    seqIndex = 0;
    updateSeqView();
    seqTimer = setInterval(() => {
      if (seqIndex < seqSteps.length) {
        seqIndex++;
        updateSeqView();
      } else {
        clearInterval(seqTimer);
      }
    }, 850);
  });

  // ================= SLIDE 8: LIVE BOOKING SIMULATOR =================
  const seatMatrixEl = document.getElementById("seatMatrix");
  const seatsData = [
    { code: "A1", type: "STD", base: 80000, booked: false },
    { code: "A2", type: "STD", base: 80000, booked: false },
    { code: "A3", type: "STD", base: 80000, booked: true },
    { code: "A4", type: "STD", base: 80000, booked: false },
    { code: "A5", type: "STD", base: 80000, booked: false },
    { code: "A6", type: "STD", base: 80000, booked: true },
    { code: "B1", type: "VIP", base: 120000, booked: false },
    { code: "B2", type: "VIP", base: 120000, booked: false },
    { code: "B3", type: "VIP", base: 120000, booked: true },
    { code: "B4", type: "VIP", base: 120000, booked: false },
    { code: "B5", type: "VIP", base: 120000, booked: false },
    { code: "B6", type: "VIP", base: 120000, booked: false }
  ];
  let selectedSeat = seatsData[0];

  const simCustomerEl = document.getElementById("simCustomerType");
  const simPaymentEl = document.getElementById("simPaymentMethod");
  const simConsoleEl = document.getElementById("simConsole");

  function renderSeats() {
    seatMatrixEl.innerHTML = "";
    seatsData.forEach(seat => {
      const btn = document.createElement("button");
      btn.className = "seat-btn";
      if (seat.type === "VIP") btn.classList.add("vip");
      if (seat.booked) btn.classList.add("booked");
      if (selectedSeat && selectedSeat.code === seat.code) btn.classList.add("selected");
      btn.textContent = `${seat.code}${seat.booked ? " ✕" : ""}`;

      btn.addEventListener("click", () => {
        if (seat.booked) {
          simConsoleEl.className = "console-output error";
          simConsoleEl.textContent = `[BusinessException] LỖI ĐỎ: Ghế ${seat.code} đã có trạng thái BOOKED trong MySQL! Không thể chọn trùng.`;
          return;
        }
        selectedSeat = seat;
        renderSeats();
        updatePricing();
        simConsoleEl.className = "console-output";
        simConsoleEl.textContent = `[SELECT] Đã chọn ghế ${seat.code} (${seat.type}). Sẵn sàng tính giá Strategy.`;
      });
      seatMatrixEl.appendChild(btn);
    });
  }

  function updatePricing() {
    const cust = simCustomerEl.value;
    let multiplier = 1.0;
    let policyName = "NormalCustomerPricePolicy";
    if (cust === "student") { multiplier = 0.85; policyName = "StudentPricePolicy (-15%)"; }
    if (cust === "vip") { multiplier = 0.75; policyName = "VipPricePolicy (-25%)"; }

    const finalAmount = Math.round(selectedSeat.base * multiplier);
    document.getElementById("simSelectedSeat").textContent = `${selectedSeat.code} (${selectedSeat.type === "VIP" ? "Ghế VIP" : "Ghế Thường"})`;
    document.getElementById("simBasePrice").textContent = selectedSeat.base.toLocaleString("vi-VN") + " đ";
    document.getElementById("simPolicyName").textContent = policyName;
    document.getElementById("simFinalPrice").textContent = finalAmount.toLocaleString("vi-VN") + " đ";
  }

  simCustomerEl.addEventListener("change", updatePricing);

  document.getElementById("btnConfirmBooking").addEventListener("click", () => {
    if (selectedSeat.booked) {
      simConsoleEl.className = "console-output error";
      simConsoleEl.textContent = `[BusinessException] Lỗi: Ghế ${selectedSeat.code} vừa được đặt xong!`;
      return;
    }
    selectedSeat.booked = true;
    const payMethod = simPaymentEl.value;
    const finalPrice = document.getElementById("simFinalPrice").textContent;
    simConsoleEl.className = "console-output success";
    simConsoleEl.textContent = `[SUCCESS] Đã lưu Ticket ghế ${selectedSeat.code} | ${payMethod}.pay(${finalPrice}) -> COMMIT MySQL!`;
    renderSeats();
  });

  document.getElementById("btnTriggerError").addEventListener("click", () => {
    simConsoleEl.className = "console-output error";
    simConsoleEl.textContent = `[BusinessException] Thread "main": Exception in BookingService.bookTicket() -> Ghế A3 đã được đặt trước đó (SQL Constraint / Validation Blocked)!`;
  });

  renderSeats();
  updatePricing();

  // ================= SLIDE 9: JUNIT TEST RUNNER =================
  const unitTests = [
    { id: "TC01", name: "testNormalCustomerPricePolicy()", expected: "80,000 VND", canFail: false },
    { id: "TC02", name: "testStudentDiscount15Percent()", expected: "68,000 VND", canFail: false },
    { id: "TC03", name: "testVipDiscount25Percent()", expected: "90,000 VND", canFail: false },
    { id: "TC04", name: "testDuplicateSeatThrowsBusinessException()", expected: "Throws BusinessException", canFail: false },
    { id: "TC05", name: "testEWalletPaymentExecution()", expected: "Transaction ID Generated", canFail: false },
    { id: "TC06", name: "testMySqlRepositoryConnection()", expected: "Connected to cinema_db", canFail: true }
  ];

  const testListEl = document.getElementById("testList");
  const testTerminalEl = document.getElementById("testTerminal");
  const testSummaryEl = document.getElementById("testSummary");
  const chkFailEl = document.getElementById("chkSimulateDbFail");

  function renderInitialTests() {
    testListEl.innerHTML = unitTests.map(t => `
      <div class="test-item" id="row-${t.id}">
        <div><strong>${t.id}:</strong> ${t.name}</div>
        <span class="badge-status" id="badge-${t.id}">PENDING</span>
      </div>
    `).join("");
  }
  renderInitialTests();

  document.getElementById("btnRunTests").addEventListener("click", () => {
    renderInitialTests();
    const simulateFail = chkFailEl.checked;
    testTerminalEl.textContent = "[JUnit5] Starting STCinemaTestSuite...\n";
    let passed = 0;
    let failed = 0;

    unitTests.forEach((t, idx) => {
      setTimeout(() => {
        const row = document.getElementById(`row-${t.id}`);
        const badge = document.getElementById(`badge-${t.id}`);
        const isFail = simulateFail && t.canFail;

        if (isFail) {
          failed++;
          row.classList.add("fail");
          badge.textContent = "FAIL ✕";
          testTerminalEl.textContent += `[FAIL] ${t.id} ${t.name}\n   ↳ AssertionError: Communications link failure to MySQL (localhost:3306/cinema_db)\n`;
        } else {
          passed++;
          row.classList.add("pass");
          badge.textContent = "PASS ✓";
          testTerminalEl.textContent += `[PASS] ${t.id} ${t.name} -> Expected: ${t.expected} (12ms)\n`;
        }

        testSummaryEl.textContent = `Kết quả: ${passed} PASS (Xanh) | ${failed} FAIL (Đỏ)`;
        testSummaryEl.style.color = failed > 0 ? "#ef4444" : "#10b981";
      }, (idx + 1) * 320);
    });
  });

  // ================= SLIDE 10: DUAL UI MOCKUP & IMAGE UPLOAD =================
  const mockupEl = document.getElementById("defaultMockup");
  const uploadedImgEl = document.getElementById("uploadedScreenshot");

  function renderMockup(mode) {
    uploadedImgEl.style.display = "none";
    mockupEl.style.display = "flex";
    if (mode === "web") {
      mockupEl.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #1e293b; padding-bottom:8px;">
          <span style="color:#38bdf8; font-weight:800;">🎬 ST CINEMA WEB (Spring Boot :8080)</span>
          <span style="font-size:11px; background:#1e293b; padding:3px 8px; border-radius:6px;">Khách hàng: Vũ Đức Trung (VIP)</span>
        </div>
        <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:10px; margin: auto 0;">
          <div style="background:#0f172a; border:1px solid #3b82f6; border-radius:8px; padding:10px;">
            <div style="font-size:11px; color:#f59e0b;">IMAX 3D • T16</div>
            <strong style="font-size:13px;">Dune: Hành Tinh Cát</strong>
            <div style="font-size:11px; color:#94a3b8; margin-top:4px;">Suất: 19:30 • Phòng 01</div>
          </div>
          <div style="background:#0f172a; border:1px solid #334155; border-radius:8px; padding:10px;">
            <div style="font-size:11px; color:#38bdf8;">2D • T13</div>
            <strong style="font-size:13px;">Oppenheimer</strong>
            <div style="font-size:11px; color:#94a3b8; margin-top:4px;">Suất: 20:15 • Phòng 02</div>
          </div>
          <div style="background:#0f172a; border:1px solid #334155; border-radius:8px; padding:10px;">
            <div style="font-size:11px; color:#10b981;">2D • P</div>
            <strong style="font-size:13px;">Kung Fu Panda 4</strong>
            <div style="font-size:11px; color:#94a3b8; margin-top:4px;">Suất: 18:00 • Phòng 03</div>
          </div>
        </div>
        <div style="background:rgba(16,185,129,0.15); border:1px solid #10b981; padding:8px 12px; border-radius:8px; font-size:12px; color:#6ee7b7;">
          ✓ Đã kết nối MySQL (cinema_db) • Sẵn sàng thay thế bằng ảnh chụp màn hình thật của bạn!
        </div>
      `;
    } else {
      mockupEl.innerHTML = `
        <div style="background:#1e293b; padding:6px 12px; border-radius:6px; display:flex; justify-content:space-between; font-size:12px;">
          <span>☕ CinemaDesktopApp — Java Swing POS (Nhân Viên Quầy)</span>
          <span>[—] [□] [✕]</span>
        </div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; font-size:12px; margin: auto 0;">
          <div style="background:#0f172a; padding:10px; border-radius:8px; border:1px solid #334155;">
            <strong style="color:#f59e0b;">Quản Lý Suất Chiếu &amp; Bán Vé</strong>
            <p style="color:#94a3b8; margin-top:6px;">• Chọn phim &amp; Phòng chiếu<br>• Chọn ghế trực quan trên JPanel<br>• Xuất hóa đơn thanh toán tiền mặt</p>
          </div>
          <div style="background:#0f172a; padding:10px; border-radius:8px; border:1px solid #334155;">
            <strong style="color:#38bdf8;">Trạng Thái Đồng Bộ</strong>
            <p style="color:#94a3b8; margin-top:6px;">• JDBC Driver: mysql-connector-j<br>• Đồng bộ tức thì với Web App<br>• Kiểm soát phân quyền Staff / Admin</p>
          </div>
        </div>
        <div style="background:rgba(59,130,246,0.15); border:1px solid #3b82f6; padding:8px 12px; border-radius:8px; font-size:12px; color:#93c5fd;">
          💡 Bấm nút "Thay Ảnh Thật Của Bạn" ở góc trên để chèn ảnh chụp app Swing từ máy tính!
        </div>
      `;
    }
  }
  renderMockup("web");

  document.querySelectorAll(".ui-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".ui-tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      renderMockup(tab.dataset.ui);
    });
  });

  document.getElementById("imgUploader").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      mockupEl.style.display = "none";
      uploadedImgEl.src = ev.target.result;
      uploadedImgEl.style.display = "block";
    };
    reader.readAsDataURL(file);
  });
});