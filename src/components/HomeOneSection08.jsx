import React, { useEffect, useRef } from 'react';
import { Modal } from 'bootstrap';

export default function HomeOneSection08() {
  const modalRef = useRef(null);
  const videoRef = useRef(null);
  const modalInstance = useRef(null);

  useEffect(() => {
    const modalElement = modalRef.current;
    if (!modalElement) return undefined;

    const instance = Modal.getOrCreateInstance(modalElement, {
      backdrop: true,
      keyboard: true,
      focus: true,
    });
    modalInstance.current = instance;

    const handleShown = () => {
      const video = videoRef.current;
      if (video) video.play().catch(() => {});
    };
    const handleHidden = () => {
      const video = videoRef.current;
      if (video) {
        video.pause();
        video.currentTime = 0;
      }
    };

    modalElement.addEventListener('shown.bs.modal', handleShown);
    modalElement.addEventListener('hidden.bs.modal', handleHidden);

    return () => {
      modalElement.removeEventListener('shown.bs.modal', handleShown);
      modalElement.removeEventListener('hidden.bs.modal', handleHidden);
      instance.dispose();
      modalInstance.current = null;
    };
  }, []);

  return (
    <>
      <section className="elementor-section elementor-top-section elementor-element elementor-element-f2bc012 elementor-section-boxed elementor-section-height-default tripzap-video-banner">
        <div className="elementor-container elementor-column-gap-no">
          <div className="elementor-column elementor-col-100 elementor-top-column elementor-element elementor-element-72262cf">
            <div className="elementor-widget-wrap elementor-element-populated">
              <div className="single-video style-one">
                <div className="choose-video-icon">
                  <div className="video-icon">
                    <button
                      className="tripzap-video-play-button"
                      type="button"
                      onClick={() => modalInstance.current?.show()}
                      aria-label="Putar video pengenalan Tripzap"
                    >
                      <span className="tripzap-video-play-triangle" aria-hidden="true" />
                    </button>
                  </div>
                  <h4 className="video_title">Play</h4>
                </div>
                <p className="tripzap-video-caption">Discover the Tripzap yacht experience</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div ref={modalRef} className="modal fade tripzap-video-modal" tabIndex="-1" aria-labelledby="tripzapVideoTitle" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered modal-xl">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="tripzapVideoTitle">Tripzap Yacht Experience</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Tutup" />
            </div>
            <div className="modal-body p-0">
              <video ref={videoRef} className="tripzap-intro-video" controls playsInline preload="metadata" poster="/tripzap-assets/goods-thumb1.png">
                <source src="/videos/yacht-intro.mp4" type="video/mp4" />
                Browser Anda tidak mendukung pemutaran video.
              </video>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
