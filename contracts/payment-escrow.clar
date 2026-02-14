
;; ChainTutor Payment Escrow

;; Data Maps
(define-map escrow {course-id: uint, student: principal} uint)
(define-map instructor-balances principal uint)

;; Constants
(define-constant err-not-authorized (err u100))
(define-constant err-insufficient-funds (err u101))
(define-constant contract-owner tx-sender)

;; Public Functions

(define-public (deposit-for-course (course-id uint) (amount uint))
    (begin
        ;; In a real scenario, this would transfer STX to the contract
        (try! (stx-transfer? amount tx-sender (as-contract tx-sender)))
        (map-set escrow {course-id: course-id, student: tx-sender} amount)
        (ok true)
    )
)

(define-public (release-payment (course-id uint) (student principal) (instructor principal))
    (let ((amount (unwrap! (map-get? escrow {course-id: course-id, student: student}) (err u404))))
        ;; Add to instructor balance (pull pattern)
        (map-set instructor-balances instructor 
            (+ (default-to u0 (map-get? instructor-balances instructor)) amount))
        (map-delete escrow {course-id: course-id, student: student})
        (ok true)
    )
)

(define-public (withdraw-earnings)
    (let ((balance (default-to u0 (map-get? instructor-balances tx-sender))))
        (asserts! (> balance u0) err-insufficient-funds)
        (try! (as-contract (stx-transfer? balance tx-sender tx-sender)))
        (map-set instructor-balances tx-sender u0)
        (ok balance)
    )
)

(define-read-only (get-instructor-balance (instructor principal))
    (default-to u0 (map-get? instructor-balances instructor))
)
